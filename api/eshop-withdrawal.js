// Odstoupení od smlouvy z e-shopu (§ 1830a obč. zák.) – přes existující Resend.
const FROM = 'Partners Taxi <objednavky@partners-taxi.cz>';
const TO_SHOP = 'doprava@partners-taxi.cz';
const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, max) => String(v || '').trim().slice(0, max);
async function sendEmail(key, payload) {
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('Resend ' + r.status + ': ' + (data.message || JSON.stringify(data)));
  return data;
}
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Metoda není povolena' }); return; }
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  if (clean(body.website, 200)) { res.status(400).json({ error: 'Neplatné odeslání' }); return; }
  const name = clean(body.name, 120);
  const order = clean(body.order, 1000);
  const email = clean(body.email, 254).toLowerCase();
  const errors = {};
  if (name.length < 2) errors.name = 'Vyplňte prosím jméno a příjmení.';
  if (order.length < 3) errors.order = 'Vyplňte prosím údaje o objednávce (např. číslo a datum objednávky).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Vyplňte prosím platný e-mail pro potvrzení.';
  if (Object.keys(errors).length) { res.status(400).json({ error: 'Zkontrolujte prosím vyplněné údaje.', errors }); return; }
  const key = process.env.RESEND_API_KEY;
  if (!key) { res.status(500).json({ error: 'E-mailová služba není nakonfigurovaná.' }); return; }
  const now = new Date();
  const submittedAt = new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', dateStyle: 'full', timeStyle: 'medium' }).format(now);
  const declaration = ['Prohlašuji, že odstupuji od kupní smlouvy uzavřené v e-shopu Partners Taxi.', 'Jméno: ' + name, 'Údaje o objednávce: ' + order, 'E-mail pro potvrzení: ' + email, 'Datum a čas odeslání: ' + submittedAt + ' (Europe/Prague)'].join('\n');
  const testMark = /\bTEST\b/i.test(name + ' ' + order) ? '[TEST] ' : '';
  try {
    await sendEmail(key, { from: FROM, to: [TO_SHOP], reply_to: email, subject: testMark + 'Odstoupení od smlouvy – e-shop Partners Taxi', text: declaration + '\n', html: '<h2>Odstoupení od smlouvy</h2><pre style="font-family:inherit;white-space:pre-wrap">' + esc(declaration) + '</pre>' });
    await sendEmail(key, { from: FROM, to: [email], reply_to: TO_SHOP, subject: testMark + 'Potvrzení odstoupení od smlouvy – Partners Taxi', text: 'Dobrý den,\n\npotvrzujeme přijetí Vašeho odstoupení od smlouvy.\n\nObsah Vašeho prohlášení:\n' + declaration + '\n\nPartners Taxi\n' + TO_SHOP + '\n', html: '<p>Dobrý den,</p><p>potvrzujeme přijetí Vašeho odstoupení od smlouvy.</p><p><strong>Obsah Vašeho prohlášení:</strong></p><pre style="font-family:inherit;white-space:pre-wrap">' + esc(declaration) + '</pre><p>Partners Taxi<br>' + TO_SHOP + '</p>' });
    res.status(200).json({ ok: true, submittedAt });
  } catch (e) { console.error(e); res.status(502).json({ error: 'Odstoupení se nepodařilo odeslat. Zkuste to prosím znovu, případně napište na ' + TO_SHOP + '.' }); }
};
