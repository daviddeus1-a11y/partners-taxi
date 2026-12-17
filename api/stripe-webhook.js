const crypto = require('crypto');
const LINKS = {
'plink_1UnKeUAYYuX7GIn0G56jBTwC':{type:'gift',value:500,price:500},
'plink_1UnKgSAYYuX7GIn0I0AysOon':{type:'gift',value:1000,price:850},
'plink_1UnKhuAYYuX7GIn0BYJMSYPy':{type:'gift',value:1500,price:1275},
'plink_1UnKjKAYYuX7GIn0id2BsIRO':{type:'gift',value:2000,price:1700},
'plink_1UnKkfAYYuX7GIn0sx489ssU':{type:'senior',value:1000,price:800},
'plink_1UnKm3AYYuX7GIn0eiuiSM4G':{type:'senior',value:1500,price:1200},
'plink_1UnKnJAYYuX7GIn0Ls7iwUNo':{type:'senior',value:2000,price:1600},
'plink_1UnKomAYYuX7GIn0dbsZDRvu':{type:'gift',value:1000,price:900},
'plink_1UnKqHAYYuX7GIn0Fb7bOzPr':{type:'gift',value:1500,price:1350},
'plink_1UnKrhAYYuX7GIn0CMb8zRQh':{type:'gift',value:2000,price:1800}};
const DB = 'https://taxi-varnsdorf-774419608-default-rtdb.firebaseio.com';
function checkNum(code, value) { var s = 'PARTNERS-TAXI|' + code + '|' + value + '|razitko'; var h = 7; for (var i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) >>> 0; } return 10000 + (h % 90000); }
function makeCode(secret, seed) { var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; var h = crypto.createHmac('sha256', secret).update(seed).digest(); var p = ''; for (var i = 0; i < 8; i++) { p += abc[h[i] % abc.length]; } return 'PT-' + p.slice(0, 4) + '-' + p.slice(4, 8); }
function readRaw(req) {
  if (req.body) return Promise.resolve(Buffer.isBuffer(req.body) ? req.body : Buffer.from(typeof req.body === 'string' ? req.body : JSON.stringify(req.body)));
  return new Promise(function (resolve) { var chunks = []; var done = false; function fin() { if (!done) { done = true; resolve(Buffer.concat(chunks)); } } req.on('data', function (c) { chunks.push(c); }); req.on('end', fin); req.on('error', fin); setTimeout(fin, 5000); });
}
async function sendResend(to, subject, text) {
  var r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Authorization': 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: 'Partners Taxi <doprava@partners-taxi.cz>', to: [to], cc: to === 'doprava@partners-taxi.cz' ? undefined : ['doprava@partners-taxi.cz'], subject: subject, text: text }), signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('resend ' + r.status + ' ' + (await r.text()));
}
module.exports = async function (req, res) {
  try {
    var secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) return res.status(500).json({ error: 'missing secret' });
    var raw = await readRaw(req);
    var sig = String(req.headers['stripe-signature'] || '');
    var parts = {}; sig.split(',').forEach(function (p) { var i = p.indexOf('='); parts[p.slice(0, i)] = p.slice(i + 1); });
    var expected = crypto.createHmac('sha256', secret).update(parts.t + '.' + raw.toString('utf8')).digest('hex');
    var given = parts.v1 || '';
    if (!parts.t || Math.abs(Date.now() / 1000 - Number(parts.t)) > 300 || given.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected))) return res.status(400).json({ error: 'bad signature' });
    var event = JSON.parse(raw.toString('utf8'));
    if (event.type !== 'checkout.session.completed') return res.status(200).json({ ok: true, ignored: event.type });
    var s = event.data.object;
    if (s.payment_status !== 'paid') return res.status(200).json({ ok: true, unpaid: true });
    var item = LINKS[s.payment_link];
    if (!item && s.payment_link === 'plink_1UnXHYAYYuX7GIn0f9bUp47y') { var amt = Math.round(s.amount_total) / 100; item = { type: 'gift', value: amt, price: amt }; }
    if (!item) return res.status(200).json({ ok: true, unknown_link: s.payment_link });
    var qty = Math.round(s.amount_total / (item.price * 100));
    if (qty < 1 || qty > 20 || Math.round(qty * item.price * 100) !== s.amount_total) return res.status(400).json({ error: 'amount mismatch' });
    var email = (s.customer_details && s.customer_details.email) || s.customer_email || '';
    var name = (s.customer_details && s.customer_details.name) || '';
    var coupons = [];
    for (var i = 0; i < qty; i++) {
      var code = makeCode(secret, s.id + ':' + i) + '-' + item.value;
      var existing = null;
      try { var er = await fetch(DB + '/coupons/' + encodeURIComponent(code) + '.json', { signal: AbortSignal.timeout(15000) }); if (er.ok) existing = await er.json(); } catch (e) {}
      var coupon = existing || { code: code, type: item.type, value: item.value, price: item.price, balance: item.value, status: 'active', email: email, name: name, session: s.id, created: Date.now(), expires: Date.now() + 365 * 24 * 3600 * 1000, check: checkNum(code, item.value) };
      if (!existing) {
        var pr = await fetch(DB + '/coupons/' + encodeURIComponent(code) + '.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(coupon), signal: AbortSignal.timeout(15000) });
        if (!pr.ok) throw new Error('db ' + pr.status + ' ' + (await pr.text()));
      }
      coupons.push(coupon);
    }
    try { await fetch(DB + '/orders/' + encodeURIComponent(s.id) + '.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session: s.id, email: email, name: name, amount: s.amount_total / 100, coupons: coupons.map(function (c) { return c.code; }), created: Date.now() }), signal: AbortSignal.timeout(15000) }); } catch (e) {}
    if (email) {
      var lines = coupons.map(function (c) { return 'Kupon ' + c.code + ' v hodnote ' + c.value + ' Kc'; }).join('\n');
      var text = 'Dekujeme za nakup kuponu Partners Taxi.\n\nVas aktivovany kupon:\n' + lines + '\n\nPlatnost 12 mesicu, cerpani po castech, prevod na jinou osobu mozny. Nelze kombinovat s vikendovou akci. Jizda na kupon ve Varnsdorfu 70 Kc, dostupnost vozu dle vytizenosti. Z kazdeho prodaneho kuponu venujeme jednu jizdu seniora zdarma, pocet jizd pro dany den bude zverejnen.\n\nKupon si muzete take stahnout po zaplaceni na partners-taxi.cz.\nKontakt: 774 419 608, doprava@partners-taxi.cz, partners-taxi.cz';
      await sendResend(email, 'Vas kupon Partners Taxi', text);
    }
    return res.status(200).json({ ok: true, coupons: coupons.map(function (c) { return c.code; }) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: String(e && e.message || e) });
  }
};
module.exports.config = { api: { bodyParser: false } };
// Partners Taxi kupony
