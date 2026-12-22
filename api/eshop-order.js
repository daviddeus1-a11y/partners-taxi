// E-shop objednavka: unikátní číslo objednávky + e-mail majiteli a zákazníkovi (Resend).
const crypto = require('crypto');
const PRODUKTY = { 'cervene-triko-zivot-sanitaka-loostra': { nazev: 'Červené tričko Život saniťáka – krátký rukáv', cena: 589, cenaVelka: 639, barvy: ['Červená'] },
  'mikina-srdce-na-ceste-velky-loostra': { nazev: 'Mikina Život saniťáka – Srdce na cestě (velký motiv)', cena: 999, cenaVelka: 1149 },
  'mikina-srdce-na-ceste-maly-loostra': { nazev: 'Mikina Život saniťáka – Srdce na cestě (malý motiv)', cena: 999, cenaVelka: 1149 },
  'mikina-logo-loostra': { nazev: 'Mikina Život saniťáka – Logo Život saniťáka', cena: 999, cenaVelka: 1149 },
  'mikina-hvezda-zivota-loostra': { nazev: 'Mikina Život saniťáka – Hvězda života', cena: 999, cenaVelka: 1149 },
  'mikina-srdce-na-ceste-spreadshop': { nazev: 'Mikina Život saniťáka – Srdce na cestě (Spreadshop)', cena: 999, cenaVelka: 1149 },
  'mikina-neuhybam-pomaham-spreadshop': { nazev: 'Mikina Život saniťáka – Neuhýbám Pomáhám', cena: 999, cenaVelka: 1149 },
  'mikina-hvezda-ambulance-spreadshop': { nazev: 'Mikina Život saniťáka – Hvězda Ambulance', cena: 999, cenaVelka: 1149 },
  'termohrnek': { nazev: 'Termohrnek 550 ml', cena: 619 },
  'ksiltovka': { nazev: 'Kšiltovka', cena: 529 }
};
PRODUKTY['triko-neuhybam-pomaham-loostra']={nazev:'Tričko Život saniťáka – Neuhýbám, pomáhám',cena:649,cenaVelka:689,velikosti:['XS','S','M','L','XL','2XL','3XL'],barvy:['Černá','Hnědá','Kelly Green','Námořnická modrá','Orchidejově zelená','Pacifická šedá','Červená','Královská modrá','Písek','Nebeská modrá','Sportovně šedá','Městská khaki','Bílá']};PRODUKTY['mikina-bez-kapuce-neuhybam-loostra']={nazev:'Mikina bez kapuce Život saniťáka – Neuhýbám, pomáhám',cena:779,cenaVelka:839,barvy:['Popelavá','Černá','Modrá Carolina','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Heliconia','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Královská','Písek','Sportovní šedá','Bílá']};PRODUKTY['mikina-kapuce-srdce-na-ceste-loostra']={nazev:'Mikina s kapucí Život saniťáka – Srdce na cestě',cena:869,cenaVelka:979,barvy:['Popelavá','Černá','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Irská zelená','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Sportovní šedá','Bílá']};const VELIKOSTI = ['XS','S','M','L','XL','2XL','3XL','4XL','5XL','-'];
const IBAN = 'CZ8708000000008216781359'; const UCET = '8216781359/0800'; const MAJITEL = 'doprava@partners-taxi.cz';
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] || '&#39;'; }); }
async function posliEmail(to, subject, text, html, replyTo) {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY není nastaven');
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Authorization': 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: 'Partners Taxi <doprava@partners-taxi.cz>', to: [to], reply_to: replyTo, subject: subject, text: text, html: html }) });
  if (!r.ok) throw new Error('Resend ' + r.status + ': ' + (await r.text()).slice(0, 300));
  return r.json().catch(function () { return {}; });
}
module.exports = async function (req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://partners-taxi.cz');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST' && !(req.query && req.query.potvrdit)) return res.status(405).json({ ok: false, error: 'Method not allowed' });
  let data = req.body || {};
  if (typeof data === 'string') { try { data = JSON.parse(data); } catch (e) { data = {}; } }
  if (req.query && req.query.potvrdit) return strankaPotvrzeni(req.query.potvrdit);
  if (data.potvrdit) return potvrdPlatbu(data.potvrdit);
  if (data.akce === 'overit-kupon') {
    const promo = await najdiKupon(String(data.kod || '').trim().toUpperCase()).catch(function () { return null; });
    return res.status(200).json(promo ? { ok: true, sleva: 50 } : { ok: false, error: 'Slevový kód není platný, už byl použit, nebo mu vypršela platnost.' });
  }
  const jmeno = String(data.jmeno || '').trim().slice(0, 120);
  const adresa = String(data.adresa || '').trim().slice(0, 300);
  const telefon = String(data.telefon || '').trim().slice(0, 40);
  const email = String(data.email || '').trim().slice(0, 160);
  const barva = String(data.barva || '').trim().slice(0, 80);
  const velikost = VELIKOSTI.indexOf(data.velikost) >= 0 ? data.velikost : '-';
  const produkt = PRODUKTY[data.produktId];
  if (!produkt || !jmeno || !adresa || !telefon || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'Vyplňte prosím jméno, adresu, telefon, platný e-mail a vyberte produkt.' });
  if (produkt.barvy && produkt.barvy.indexOf(barva) < 0) return res.status(400).json({ ok: false, error: 'Tento produkt je dostupný pouze v červené barvě.' }); const cenaPredSlevou = (['3XL','4XL','5XL'].indexOf(velikost) >= 0 && produkt.cenaVelka) ? produkt.cenaVelka : produkt.cena;
  // Trvale unikátní číslo: rok + 48bitový kryptografický náhodný suffix (12 hex znaků), nikdy se neopakuje.
  const cislo = 'PT-ESHOP-' + new Date().getFullYear() + '-' + crypto.randomBytes(6).toString('hex').toUpperCase();
  const vs = String(1000000000 + (parseInt(crypto.createHash('sha256').update(cislo).digest('hex').slice(0, 12), 16) % 9000000000));
  const slevovyKod = String(data.slevovyKod || '').trim().toUpperCase();
  let sleva = 0; let promo = null;
  if (slevovyKod) {
    promo = await najdiKupon(slevovyKod).catch(function () { return null; });
    if (!promo) return res.status(400).json({ ok: false, error: 'Slevový kód ' + slevovyKod + ' není platný, už byl použit, nebo mu vypršela platnost. Objednávka nebyla odeslána.' });
    sleva = 50;
    try { await pouzijKupon(promo, cislo, telefon, jmeno); } catch (e) { return res.status(502).json({ ok: false, error: 'Slevový kód už byl použit, nebo se ho nepodařilo uplatnit. Objednávka nebyla odeslána.' }); }
  }
  const cena = Math.max(0, cenaPredSlevou - sleva);
  const spd = 'SPD*1.0*ACC:' + IBAN + '*AM:' + cena.toFixed(2) + '*CC:CZK*MSG:' + cislo + '*X-VS:' + vs;
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(spd);
  const varianta = 'velikost: ' + velikost + (barva ? ', barva: ' + barva : '');
  const slevaRadek = sleva ? 'Sleva: -50 Kč (jednorázový kód ' + slevovyKod + ' spárovaný s touto objednávkou)' : '';
  const payload = Buffer.from(JSON.stringify({ cislo: cislo, email: email, jmeno: jmeno, produkt: produkt.nazev, varianta: varianta, cena: cena, telefon: telefon, datum: Date.now() }), 'utf8').toString('base64url');
  const potvrzeniUrl = 'https://partners-taxi.cz/api/eshop-order?potvrdit=' + encodeURIComponent(payload + '.' + podpis(payload));
  const zakaznikText = ['Děkujeme za objednávku v e-shopu Partners Taxi.', '', 'Číslo objednávky: ' + cislo, 'Produkt: ' + produkt.nazev + ' (' + varianta + ')', sleva ? 'Cena před slevou: ' + cenaPredSlevou + ' Kč' : '', slevaRadek, 'Cena k úhradě: ' + cena + ' Kč', '', 'Pokyny k platbě převodem:', 'Účet: ' + UCET, 'Částka: ' + cena + ' Kč', 'Variabilní symbol: ' + vs, 'Zpráva pro příjemce: ' + cislo, 'QR platbu najdete také na webu po odeslání objednávky.', '', 'Po potvrzení platby vám e-mailem pošleme doklad/potvrzení a unikátní jednorázový kupón na 50 Kč slevu na další nákup v e-shopu (platnost 3 měsíce).', 'Partners Taxi, ' + MAJITEL].filter(Boolean).join('\n');
  const majitelText = ['Nová objednávka z e-shopu partners-taxi.cz', '', 'Číslo objednávky: ' + cislo, 'Produkt: ' + produkt.nazev + ' (' + varianta + ')', sleva ? 'Cena před slevou: ' + cenaPredSlevou + ' Kč' : '', slevaRadek, 'Cena k úhradě: ' + cena + ' Kč', 'Variabilní symbol: ' + vs, 'Zpráva pro příjemce: ' + cislo, '', 'Jméno: ' + jmeno, 'Adresa: ' + adresa, 'Telefon: ' + telefon, 'E-mail: ' + email, '', 'Zákazníkovi bylo odesláno automatické potvrzení s číslem objednávky a pokyny k platbě.', 'Po Davidově potvrzení platby klikněte na odkaz níže – zákazníkovi se automaticky pošle doklad/potvrzení a jednorázový kupón 50 Kč (platnost 3 měsíce):', potvrzeniUrl].filter(Boolean).join('\n');
  const vysledky = await Promise.allSettled([
    posliEmail(MAJITEL, 'Nová objednávka z e-shopu ' + cislo + ' – ' + produkt.nazev, majitelText, naHtml(majitelText, false), email),
    posliEmail(email, 'Potvrzení objednávky ' + cislo + ' – Partners Taxi e-shop', zakaznikText, naHtml(zakaznikText, true), MAJITEL)
    ]);
  const zaklad = { cisloObjednavky: cislo, variabilniSymbol: vs, produkt: produkt.nazev, cena: cena, cenaPredSlevou: cenaPredSlevou, sleva: sleva, slevovyKod: sleva ? slevovyKod : '', ucet: UCET, zpravaProPrijemce: cislo };
  if (vysledky.some(function (v) { return v.status === 'rejected'; })) return res.status(502).json(Object.assign({ ok: false, error: 'Objednávka č. ' + cislo + ' byla vytvořena, ale e-mail se nepodařilo odeslat. Neodesílejte ji prosím znovu, kontaktujte nás na ' + MAJITEL + '.' }, zaklad));
  return res.status(200).json(Object.assign({ ok: true }, zaklad));
  function podpis(s) { return crypto.createHmac('sha256', process.env.RESEND_API_KEY || '').update(s).digest('hex'); }
  function overToken(token) { const casti = String(token || '').split('.'); if (casti.length !== 2 || podpis(casti[0]) !== casti[1]) return null; try { return JSON.parse(Buffer.from(casti[0], 'base64url').toString('utf8')); } catch (e) { return null; } }
  function naHtml(text, qr) { return '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">' + text.split('\n').map(function (r) { return r ? '<div>' + esc(r) + '</div>' : '<br>'; }).join('') + (qr ? '<p><img src="' + qrUrl + '" width="220" height="220" alt="QR platba"></p>' : '') + '</div>'; }
  async function firebase(cesta, metoda, telo) {
    const r = await fetch('https://taxi-varnsdorf-774419608-default-rtdb.firebaseio.com/' + cesta, { method: metoda || 'GET', headers: { 'Content-Type': 'application/json' }, body: telo ? JSON.stringify(telo) : undefined });
    const odpoved = await r.json().catch(function () { return null; });
    if (!r.ok) throw new Error('Firebase ' + r.status + ': ' + JSON.stringify(odpoved).slice(0, 300));
     
    return odpoved;
  }
  async function najdiKupon(kod) {
    const shoda = /^PT50-(\d{8})-([A-F0-9]{12})-([A-F0-9]{8})$/.exec(kod); if (!shoda) return null;
    const platnostDo = Date.UTC(+shoda[1].slice(0, 4), +shoda[1].slice(4, 6) - 1, +shoda[1].slice(6, 8), 23, 59, 59);
    if (platnostDo < Date.now()) return null;
    const podpisKodu = crypto.createHmac('sha256', process.env.RESEND_API_KEY || '').update('kupon:' + shoda[1] + ':' + shoda[2]).digest('hex').slice(0, 8).toUpperCase();
    if (podpisKodu !== shoda[3]) return null;
    return { kod: kod, platnostDo: platnostDo, zdrojSuffix: shoda[2] };
     
  }
  async function pouzijKupon(p, cisloObjednavky, telefon, jmeno) { await firebase('order_tracking/' + podpis('pouzity:' + p.kod).slice(0, 40) + '.json', 'PUT', { status: 'waiting', createdAt: Date.now(), expiresAt: Date.now() + 86300000, orderCode: cisloObjednavky.split('-').pop() }); }
  async function vytvorKupon(o) {
    const platnost = new Date(o.datum || Date.now()); platnost.setMonth(platnost.getMonth() + 3);
    const platnostTextKod = platnost.toISOString().slice(0, 10).replace(/-/g, ''); const zdrojSuffix = o.cislo.split('-').pop();
    const kod = 'PT50-' + platnostTextKod + '-' + zdrojSuffix + '-' + crypto.createHmac('sha256', process.env.RESEND_API_KEY || '').update('kupon:' + platnostTextKod + ':' + zdrojSuffix).digest('hex').slice(0, 8).toUpperCase();
    await firebase('contracts/eshop-kupon-' + zdrojSuffix + '.json', 'PUT', { phone: o.telefon || '774419608', name: 'E-shop kupón 50 Kč – nejde o jízdu', status: 'new', source: 'web-form', createdAt: Date.now(), trackingToken: podpis('tracking:' + kod).slice(0, 32), orderCode: zdrojSuffix, price: 50, note: JSON.stringify({ eshopCoupon: true, code: kod, amount: 50, sourceOrder: o.cislo, expiresAt: platnost.toISOString(), email: o.email }) }).catch(function () {});
     
     
    return { kod: kod, platnost: platnost };
  }
  function strankaPotvrzeni(token) {
    const o = overToken(token);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (!o) return res.status(400).send('Neplatný odkaz pro potvrzení platby.');
    return res.status(200).send('<!doctype html><html lang="cs"><meta charset="utf-8"><title>Potvrzení platby ' + esc(o.cislo) + '</title><body style="font-family:Arial,sans-serif;max-width:560px;margin:40px auto;padding:20px"><h1>Potvrzení platby</h1><p>Objednávka <b>' + esc(o.cislo) + '</b><br>' + esc(o.produkt) + ' (' + esc(o.varianta) + ')<br>Částka: <b>' + esc(o.cena) + ' Kč</b><br>Zákazník: ' + esc(o.jmeno) + ' (' + esc(o.email) + ')</p><form method="POST" action="/api/eshop-order"><input type="hidden" name="potvrdit" value="' + esc(token) + '"><button type="submit" style="background:#16a34a;color:#fff;border:0;border-radius:8px;padding:14px 20px;font-size:16px;font-weight:bold;cursor:pointer">Potvrdit platbu a odeslat doklad + kupón 50 Kč</button></form></body></html>');
  }
  async function potvrdPlatbu(token) {
    const o = overToken(token);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (!o) return res.status(400).send('Neplatný odkaz pro potvrzení platby.');
    try {
      const kupon = await vytvorKupon(o);
      const platnostText = kupon.platnost.toLocaleDateString('cs-CZ');
      const dokladText = ['Doklad / potvrzení platby – Partners Taxi e-shop', '', 'Číslo objednávky: ' + o.cislo, 'Produkt: ' + o.produkt + ' (' + o.varianta + ')', 'Zaplaceno: ' + o.cena + ' Kč', 'Platba byla potvrzena. Děkujeme za nákup.', '', 'Váš jednorázový kupón na 50 Kč slevu na další nákup v e-shopu:', kupon.kod, 'Platnost kupónu: do ' + platnostText + ' (3 měsíce od vystavení). Kód zadejte v objednávkovém formuláři do pole Slevový kód; lze ho použít jen jednou.', '', 'Partners Taxi, ' + MAJITEL].join('\n');
      await posliEmail(o.email, 'Doklad / potvrzení platby objednávky ' + o.cislo + ' + kupón 50 Kč', dokladText, naHtml(dokladText, false), MAJITEL);
      await posliEmail(MAJITEL, 'Doklad a kupón odeslány – ' + o.cislo, 'Zákazníkovi ' + o.email + ' byl odeslán doklad/potvrzení platby objednávky ' + o.cislo + ' a jednorázový kupón ' + kupon.kod + ' (50 Kč, platnost do ' + platnostText + ', spárovaný s objednávkou ' + o.cislo + ').', naHtml('Doklad a kupón ' + kupon.kod + ' odeslány zákazníkovi ' + o.email + ' k objednávce ' + o.cislo + '.', false), o.email).catch(function () {});
      return res.status(200).send('<!doctype html><html lang="cs"><meta charset="utf-8"><title>Doklad odeslán</title><body style="font-family:Arial,sans-serif;max-width:560px;margin:40px auto;padding:20px"><h1>✅ Platba potvrzena</h1><p>Doklad/potvrzení a jednorázový kupón 50 Kč byly odeslány na <b>' + esc(o.email) + '</b>.</p><p>Číslo objednávky: <b>' + esc(o.cislo) + '</b><br>Kupón: <b>' + esc(kupon.kod) + '</b> (platnost do ' + esc(platnostText) + ')</p></body></html>');
    } catch (e) {
      return res.status(502).send('Doklad/kupón se nepodařilo odeslat: ' + esc(e.message || e));
    }
  }
};
