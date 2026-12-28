/* Odstoupení od smlouvy (§ 1830a obč. zák., od 1. 1. 2027) – tlačítko v e-shopu + formulář. */
(function () {
  'use strict';
  if (window.__ptOdstoupeni) return; window.__ptOdstoupeni = true;
  var css = '#pt-withdraw-bar{position:sticky;top:0;z-index:60;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:#111;border:2px solid #f5c518;border-radius:14px;padding:12px 14px;margin:10px} #pt-withdraw-bar p{margin:0;color:#fff;font-weight:600} #pt-withdraw-open,#pt-withdraw-submit{background:#f5c518;color:#111;border:0;border-radius:999px;padding:13px 22px;font-size:17px;font-weight:800;cursor:pointer} #pt-withdraw-open:focus-visible,#pt-withdraw-submit:focus-visible{outline:3px solid #fff;outline-offset:2px} #pt-withdraw-overlay{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.78);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:18px 12px} #pt-withdraw-overlay.open{display:flex} .pt-w-card{background:#fff;color:#111;max-width:560px;width:100%;border-radius:18px;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.5)} .pt-w-card h2{margin:0 36px 8px 0} .pt-w-card label{display:block;font-weight:700;margin:16px 0 6px} .pt-w-card input,.pt-w-card textarea{width:100%;box-sizing:border-box;padding:12px;border:1.5px solid #888;border-radius:10px;font:inherit} .pt-w-err{color:#b00020;font-weight:600;margin:6px 0 0;display:none} .pt-w-err.show{display:block} #pt-withdraw-close{float:right;background:none;border:0;font-size:28px;cursor:pointer;line-height:1} #pt-withdraw-submit{width:100%;margin-top:20px} #pt-withdraw-submit[disabled]{opacity:.6} .pt-w-status{margin-top:14px;font-weight:700} .pt-w-hp{position:absolute;left:-9999px}';
  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  var overlay = document.createElement('div'); overlay.id = 'pt-withdraw-overlay';
  overlay.innerHTML = '<div class="pt-w-card" role="dialog" aria-modal="true" aria-labelledby="pt-w-title">'
    + '<button type="button" id="pt-withdraw-close" aria-label="Zavřít">&times;</button>'
    + '<h2 id="pt-w-title">Odstoupit od smlouvy</h2>'
    + '<p>Vyplňte prosím údaje o své objednávce. Po odeslání vám bez zbytečného odkladu pošleme potvrzení s obsahem prohlášení a datem a časem odeslání na uvedený e-mail.</p>'
    + '<form id="pt-withdraw-form" novalidate>'
    + '<label for="pt-w-name">Jméno a příjmení</label><input id="pt-w-name" name="name" autocomplete="name" required><p class="pt-w-err" id="pt-w-err-name"></p>'
    + '<label for="pt-w-order">Údaje o objednávce (číslo a datum objednávky, případně zboží)</label><textarea id="pt-w-order" name="order" rows="3" required></textarea><p class="pt-w-err" id="pt-w-err-order"></p>'
    + '<label for="pt-w-email">E-mail pro potvrzení</label><input id="pt-w-email" name="email" type="email" autocomplete="email" required><p class="pt-w-err" id="pt-w-err-email"></p>'
    + '<input class="pt-w-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
    + '<button type="submit" id="pt-withdraw-submit">Potvrdit odstoupení od smlouvy</button>'
    + '<p class="pt-w-status" id="pt-w-status" role="status" aria-live="polite"></p></form></div>';
  document.body.appendChild(overlay);
  function openForm() { overlay.classList.add('open'); var n = document.getElementById('pt-w-name'); if (n) n.focus(); }
  function closeForm() { overlay.classList.remove('open'); }
  document.getElementById('pt-withdraw-close').addEventListener('click', closeForm);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeForm(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeForm(); });
  function addButton() {
    if (document.getElementById('pt-withdraw-bar')) return true;
    var shop = document.getElementById('eshopOverlay'); if (!shop) return false;
    var bar = document.createElement('div'); bar.id = 'pt-withdraw-bar';
    bar.innerHTML = '<p>Koupili jste v našem e-shopu a chcete odstoupit od smlouvy?</p>';
    var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'pt-withdraw-open'; btn.textContent = 'Odstoupit od smlouvy';
    btn.addEventListener('click', openForm); bar.appendChild(btn);
    shop.insertBefore(bar, shop.firstChild); return true;
  }
  if (!addButton()) {
    var tries = 0; var iv = setInterval(function () { if (addButton() || ++tries > 40) clearInterval(iv); }, 500);
    new MutationObserver(function () { addButton(); }).observe(document.body, { childList: true, subtree: true });
  }
  if (location.hash === '#odstoupeni') openForm();
  window.addEventListener('hashchange', function () { if (location.hash === '#odstoupeni') openForm(); });
  function setErr(field, msg) {
    var el = document.getElementById('pt-w-err-' + field);
    if (el) { el.textContent = msg || ''; el.classList.toggle('show', !!msg); }
    var input = document.getElementById('pt-w-' + field);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  document.getElementById('pt-withdraw-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('pt-w-name').value.trim();
    var order = document.getElementById('pt-w-order').value.trim();
    var email = document.getElementById('pt-w-email').value.trim();
    var website = overlay.querySelector('[name=website]').value;
    var ok = true;
    if (name.length < 2) { ok = false; setErr('name', 'Vyplňte prosím jméno a příjmení.'); } else setErr('name', '');
    if (order.length < 3) { ok = false; setErr('order', 'Vyplňte prosím údaje o objednávce (např. číslo a datum objednávky).'); } else setErr('order', '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { ok = false; setErr('email', 'Vyplňte prosím platný e-mail pro potvrzení.'); } else setErr('email', '');
    var status = document.getElementById('pt-w-status');
    if (!ok) { status.textContent = 'Zkontrolujte prosím vyplněné údaje.'; return; }
    var submit = document.getElementById('pt-withdraw-submit');
    submit.disabled = true; status.textContent = 'Odesílám…';
    fetch('/api/eshop-withdrawal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name, order: order, email: email, website: website }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.d.error || 'Odeslání se nezdařilo.');
        status.textContent = 'Děkujeme. Vaše odstoupení od smlouvy jsme přijali' + (res.d.submittedAt ? ' (' + res.d.submittedAt + ')' : '') + '. Potvrzení jsme poslali na e-mail ' + email + '.';
        e.target.reset();
      })
      .catch(function (err) { status.textContent = err.message + ' Případně napište na doprava@partners-taxi.cz.'; })
      .then(function () { submit.disabled = false; });
  });
})();
