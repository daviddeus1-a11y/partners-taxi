/* E-shop Život saniťáka – partners-taxi.cz */
(function () {
  'use strict';
  var IBAN = 'CZ8708000000008216781359';
  var UCET = '8216781359/0800';
  var LOOSTRA = 'https://zivot-sanitaka.merchsite.shop/en/catalog';
  var SPREADSHOP = 'https://zivot-sanitaka0.myspreadshop.de/';
  var VELIKOSTI = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];
  var BARVY = ['Černá', 'Bílá', 'Námořnická modrá', 'Šedá', 'Červená'];
  var PRODUKTY = {
    'mikina-srdce-na-ceste-velky-loostra': { nazev: 'Mikina Život saniťáka – Srdce na cestě (velký motiv)', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16355', obrazek: 'https://images.loostra.cz/images/rendering/ZS00013/zs00013-2-0001.1.png?version=1&width=500&height=500&objectFit=contain', popis: 'Mikina Gildan 18500 z Loostry s velkým motivem Srdce na cestě.' },
    'mikina-srdce-na-ceste-maly-loostra': { nazev: 'Mikina Život saniťáka – Srdce na cestě (malý motiv)', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16360', obrazek: 'https://images.loostra.cz/images/rendering/ZS00018/zs00018-2-0001.1.png?version=1&width=500&height=500&objectFit=contain', popis: 'Mikina Gildan 18500 z Loostry s malým motivem Srdce na cestě.' },
    'mikina-logo-loostra': { nazev: 'Mikina Život saniťáka – Logo Život saniťáka', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16359', obrazek: 'https://images.loostra.cz/images/rendering/ZS00017/zs00017-2-0001.1.png?version=1&width=500&height=500&objectFit=contain', popis: 'Mikina Gildan 18500 z Loostry s logem Život saniťáka.' },
    'mikina-hvezda-zivota-loostra': { nazev: 'Mikina Život saniťáka – Hvězda života', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16358', obrazek: 'https://images.loostra.cz/images/rendering/ZS00016/zs00016-2-0001.1.png?version=1&width=500&height=500&objectFit=contain', popis: 'Mikina Gildan 18500 z Loostry s motivem Hvězda života.' },
    'mikina-srdce-na-ceste-spreadshop': { nazev: 'Mikina Život saniťáka – Srdce na cestě (Spreadshop)', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka0.myspreadshop.de/srdce+na+cest%C4%9B-A69e0f6bd2a1bdc4c7b53b0ea?productType=1565&sellable=l2eL2LQZ1rHrgpnyVwzv-1565-23&appearance=2', obrazek: 'https://image.spreadshirtmedia.net/image-server/v1/products/T1565A2PA4267PT17X32Y0D305761774W25000H25000/views/1,width=450,height=450,appearanceId=2,backgroundColor=F2F2F2,srdce-na-ceste.jpg', popis: 'Mikina ze Spreadshopu s motivem Srdce na cestě.' },
    'mikina-neuhybam-pomaham-spreadshop': { nazev: 'Mikina Život saniťáka – Neuhýbám Pomáhám', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka0.myspreadshop.de/neuh%C3%BDba%CC%81m+pom%C3%A1h%C3%A1m-A69e0f6e32a1bdc4c7b53b0f2?productType=1565&sellable=3YbN3VJ4Q5hLzE6Gq9oX-1565-23&appearance=2', obrazek: 'https://image.spreadshirtmedia.net/image-server/v1/products/T1565A2PA4267PT17X27Y5D305761783W20436H25000/views/1,width=450,height=450,appearanceId=2,backgroundColor=F2F2F2,neuhybam-pomaham.jpg', popis: 'Mikina ze Spreadshopu s motivem Neuhýbám Pomáhám.' },
    'mikina-hvezda-ambulance-spreadshop': { nazev: 'Mikina Život saniťáka – Hvězda Ambulance', cena: 899, cenaVelka: 1049, obchod: 'https://zivot-sanitaka0.myspreadshop.de/hv%C4%9Bzda+ambulance-A69e0f5b82a1bdc4c7b53afc9?productType=1565&sellable=D8lYbG9zJkS5jV6wR4pQ-1565-23&appearance=2', obrazek: 'https://image.spreadshirtmedia.net/image-server/v1/products/T1565A2PA4267PT17X33Y5D305761536W23448H25000/views/1,width=450,height=450,appearanceId=2,backgroundColor=F2F2F2,hvezda-ambulance.jpg', popis: 'Mikina ze Spreadshopu s motivem Hvězda Ambulance.' },
    termohrnek: { nazev: 'Termohrnek 550 ml', cena: 619, obchod: LOOSTRA, popis: 'Termohrnek o objemu 550 ml s motivem Život saniťáka.' },
    ksiltovka: { nazev: 'Kšiltovka', cena: 429, obchod: LOOSTRA, popis: 'Kšiltovka s motivem Život saniťáka.' }
  };
  function cena(id, velikost) {
    var p = PRODUKTY[id];
    if (p.cenaVelka && ['3XL', '4XL', '5XL'].indexOf(velikost) >= 0) return p.cenaVelka;
    return p.cena;
  }
  function kc(n) { return n.toLocaleString('cs-CZ') + ' Kč'; }
  var css = [
    '#eshopOverlay{position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:99999;display:none;overflow-y:auto;padding:24px 14px;font-family:inherit}',
    '#eshopOverlay.otevreno{display:block}',
    '.eshopBox{max-width:1080px;margin:0 auto;background:linear-gradient(180deg,#0b2417,#071a10);border:2px solid #16a34a;border-radius:22px;padding:30px 28px;color:#e7f5ec;position:relative;box-shadow:0 24px 70px rgba(0,0,0,.7)}',
    '.eshopBox h2{color:#22c55e;font-size:30px;font-weight:800;margin:0 44px 6px 0}',
    '.eshopBox h3{color:#fff;font-size:20px;font-weight:800;margin:0 0 4px}',
    '.eshopZavrit{position:absolute;top:16px;right:16px;width:38px;height:38px;border-radius:50%;border:2px solid #22c55e;background:transparent;color:#22c55e;font-size:19px;font-weight:800;cursor:pointer}',
    '.eshopSleva{background:#14532d;border:1px solid #22c55e;border-radius:14px;padding:14px 18px;font-weight:700;font-size:18px;margin:16px 0 22px;color:#dcfce7}',
    '.eshopMrizka{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}',
    '.eshopKarta{background:rgba(255,255,255,.05);border:1px solid rgba(34,197,94,.45);border-radius:16px;padding:18px;display:flex;flex-direction:column}',
    '.eshopFoto{width:100%;aspect-ratio:1;object-fit:contain;background:#f2f2f2;border-radius:12px;margin:0 0 14px}',
    '.eshopCena{color:#22c55e;font-size:26px;font-weight:900;margin:6px 0 2px}',
    '.eshopPozn{color:#b7d8c2;font-size:13px;margin:0 0 14px}',
    '.eshopKarta label{display:block;font-weight:700;margin:8px 0 5px;color:#dcfce7}',
    '.eshopKarta select{width:100%;box-sizing:border-box;border-radius:9px;border:1px solid #2f6b45;background:#0a1f13;color:#fff;padding:10px 12px;font-size:15px;margin:0 0 8px}',
    '.eshopBtn{display:block;width:100%;box-sizing:border-box;text-align:center;background:#16a34a;color:#fff;border:0;border-radius:10px;padding:11px 12px;font-weight:800;cursor:pointer;text-decoration:none;margin:0 0 8px;font-size:15px}',
    '.eshopBtn:hover{background:#15803d}',
    '.eshopBtnObchod{background:transparent;border:1px solid #22c55e;color:#bbf7d0;margin-top:auto}',
    '.eshopForm{margin-top:28px;background:rgba(255,255,255,.04);border:1px solid rgba(34,197,94,.4);border-radius:16px;padding:20px}',
    '.eshopForm label{display:block;font-weight:700;margin:12px 0 5px;color:#dcfce7}',
    '.eshopForm input,.eshopForm select,.eshopForm textarea{width:100%;box-sizing:border-box;border-radius:9px;border:1px solid #2f6b45;background:#0a1f13;color:#fff;padding:10px 12px;font-size:15px}',
    '.eshopQr{display:flex;gap:20px;flex-wrap:wrap;align-items:center;margin-top:18px;background:#fff;color:#111;border-radius:14px;padding:16px}',
    '.eshopQr img,.eshopQr canvas{width:170px;height:170px}',
    '.eshopPodminky{margin-top:24px;color:#cfe9d8;font-size:14px;line-height:1.55}',
    '.eshopPodminky h3{margin-bottom:8px}',
    '#eshopStav{margin-top:12px;font-weight:700}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  function moznosti(hodnoty, vybrana) {
    return hodnoty.map(function (h) { return '<option' + (h === vybrana ? ' selected' : '') + '>' + h + '</option>'; }).join('');
  }
  function karta(id) {
    var p = PRODUKTY[id];
    var poznamka = p.cenaVelka ? 'Velikosti 3XL–5XL: 1 049 Kč. Cena po slevě, včetně poštovného.' : 'Cena po slevě, včetně poštovného.';
    var vyber = p.cenaVelka ?
      '<label>Velikost<select data-eshop-velikost>' + moznosti(VELIKOSTI, 'M') + '</select></label>' +
      '<label>Barva<select data-eshop-barva>' + moznosti(BARVY, 'Černá') + '</select></label>' : '';
    return '<div class="eshopKarta">' +
      (p.obrazek ? '<img class="eshopFoto" src="' + p.obrazek + '" alt="' + p.nazev + '" loading="lazy">' : '') +
      '<h3>' + p.nazev + '</h3><div class="eshopCena">' + kc(p.cena) + '</div>' +
      '<p class="eshopPozn">' + poznamka + '</p><p>' + p.popis + '</p>' + vyber +
      '<button type="button" class="eshopBtn" data-eshop-produkt="' + id + '">Koupit přímo u nás se slevou 5 %</button>' +
      '<a class="eshopBtn eshopBtnObchod" href="' + p.obchod + '" target="_blank" rel="noopener">Koupit v obchodě</a></div>';
  }
  var overlay = document.createElement('div');
  overlay.id = 'eshopOverlay';
  overlay.innerHTML =
    '<div class="eshopBox" role="dialog" aria-modal="true" aria-label="E-shop Život saniťáka">' +
    '<button type="button" class="eshopZavrit" id="eshopZavrit" aria-label="Zavřít">×</button>' +
    '<h2>E-shop Život saniťáka</h2>' +
    '<p>Merch Život saniťáka. Ceny jsou konečné, včetně poštovného.</p>' +
    '<div class="eshopSleva">Osobní sleva 5 % při nákupu přímo u nás</div>' +
    '<div class="eshopMrizka">' + Object.keys(PRODUKTY).map(karta).join('') + '</div>' +
    '<form class="eshopForm" id="eshopForm">' +
    '<h3>Objednávka přímo u nás se slevou 5 %</h3>' +
    '<label for="eshopJmeno">Jméno a příjmení</label><input id="eshopJmeno" name="jmeno" required autocomplete="name">' +
    '<label for="eshopAdresa">Adresa (ulice, číslo popisné, město, PSČ)</label><textarea id="eshopAdresa" name="adresa" rows="2" required autocomplete="street-address"></textarea>' +
    '<label for="eshopProdukt">Produkt</label><select id="eshopProdukt" name="produkt">' +
    Object.keys(PRODUKTY).map(function (id) { var p = PRODUKTY[id]; return '<option value="' + id + '">' + p.nazev + ' – ' + kc(p.cena) + (p.cenaVelka ? ' (3XL–5XL 1 049 Kč)' : '') + '</option>'; }).join('') + '</select>' +
    '<label for="eshopVelikost">Velikost (u mikiny)</label><select id="eshopVelikost" name="velikost"><option value="">–</option>' + moznosti(VELIKOSTI, '') + '</select>' +
    '<label for="eshopBarva">Barva</label><select id="eshopBarva" name="barva">' + moznosti(BARVY, 'Černá') + '</select>' +
    '<label for="eshopTelefon">Telefon</label><input id="eshopTelefon" name="telefon" type="tel" required autocomplete="tel">' +
    '<label for="eshopEmail">E-mail</label><input id="eshopEmail" name="email" type="email" required autocomplete="email">' +
    '<div class="eshopQr"><div id="eshopQrKod" aria-label="QR kód pro platbu"></div>' +
    '<div><strong>Platba předem QR kódem</strong><br>Částka: <strong id="eshopCastka"></strong><br>' +
    'Účet České spořitelny: ' + UCET + '<br>Zpráva pro příjemce: <span id="eshopZprava"></span><br>' +
    'Naskenujte QR kód v bankovní aplikaci. Výroba začne po přijetí platby.</div></div>' +
    '<button type="submit" class="eshopBtn" style="margin-top:16px">Odeslat objednávku</button>' +
    '<div id="eshopStav" role="status"></div></form>' +
    '<div class="eshopPodminky"><h3>Podmínky přímého prodeje</h3>' +
    '<p>Prodávající: David Deus, IČO 72663162. Objednávka se odesílá formulářem výše na e-mail doprava@partners-taxi.cz. ' +
    'Platba probíhá předem QR platbou na podnikatelský účet České spořitelny ' + UCET + '; ceny jsou konečné včetně poštovného a slevy 5 % při nákupu přímo u nás. ' +
    'Výroba zboží začíná až po přijetí platby. Dodací lhůtu vám potvrdíme e-mailem po přijetí objednávky a platby; zboží zasíláme poštou na adresu uvedenou v objednávce. ' +
    'Od smlouvy můžete odstoupit do 14 dnů od převzetí zboží, a to e-mailem na doprava@partners-taxi.cz; zboží vraťte nepoškozené a nepoužité, peníze vrátíme do 14 dnů od doručení vráceného zboží. ' +
    'Reklamaci vadného zboží uplatněte e-mailem na doprava@partners-taxi.cz s popisem vady a fotografií; reklamaci vyřídíme bez zbytečného odkladu, nejpozději do 30 dnů.</p></div>' +
    '</div>';
  document.body.appendChild(overlay);
  var produktEl = document.getElementById('eshopProdukt');
  var velikostEl = document.getElementById('eshopVelikost');
  var barvaEl = document.getElementById('eshopBarva');
  function spd() {
    var p = PRODUKTY[produktEl.value];
    var castka = cena(produktEl.value, velikostEl.value).toFixed(2);
    var zprava = 'E-shop Zivot sanitaka ' + p.nazev.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return { text: 'SPD*1.0*ACC:' + IBAN + '*AM:' + castka + '*CC:CZK*MSG:' + zprava, zprava: zprava };
  }
  function vykresliQr() {
    var q = spd();
    document.getElementById('eshopCastka').textContent = kc(cena(produktEl.value, velikostEl.value));
    document.getElementById('eshopZprava').textContent = q.zprava;
    var box = document.getElementById('eshopQrKod');
    box.innerHTML = '';
    if (window.QRCode) {
      new QRCode(box, { text: q.text, width: 170, height: 170, correctLevel: QRCode.CorrectLevel.M });
    } else {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
      s.onload = vykresliQr;
      document.head.appendChild(s);
    }
  }
  produktEl.addEventListener('change', function () {
    if (PRODUKTY[produktEl.value].cenaVelka && !velikostEl.value) velikostEl.value = 'M';
    if (!PRODUKTY[produktEl.value].cenaVelka) velikostEl.value = '';
    vykresliQr();
  });
  velikostEl.addEventListener('change', vykresliQr);
  function otevri(produkt) {
    overlay.classList.add('otevreno');
    document.body.style.overflow = 'hidden';
    if (produkt) { produktEl.value = produkt; produktEl.dispatchEvent(new Event('change')); }
    vykresliQr();
  }
  function zavri() {
    overlay.classList.remove('otevreno');
    document.body.style.overflow = '';
    if (location.hash === '#eshop') history.replaceState(null, '', location.pathname + location.search);
  }
  document.getElementById('eshopZavrit').addEventListener('click', zavri);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) zavri(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zavri(); });
  overlay.querySelectorAll('[data-eshop-produkt]').forEach(function (b) {
    b.addEventListener('click', function () {
      var kartaEl = b.closest('.eshopKarta');
      var v = kartaEl.querySelector('[data-eshop-velikost]');
      var barva = kartaEl.querySelector('[data-eshop-barva]');
      produktEl.value = b.getAttribute('data-eshop-produkt');
      if (v) velikostEl.value = v.value;
      if (barva) barvaEl.value = barva.value;
      produktEl.dispatchEvent(new Event('change'));
      if (v) velikostEl.value = v.value;
      vykresliQr();
      document.getElementById('eshopForm').scrollIntoView({ behavior: 'smooth' });
    });
  });
  document.getElementById('eshopForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var stav = document.getElementById('eshopStav');
    var p = PRODUKTY[produktEl.value];
    var castka = cena(produktEl.value, velikostEl.value);
    var data = {
      _subject: 'Objednávka E-shop Život saniťáka – ' + p.nazev,
      _template: 'table',
      Jméno: document.getElementById('eshopJmeno').value,
      Adresa: document.getElementById('eshopAdresa').value,
      Produkt: p.nazev,
      Velikost: velikostEl.value || '–',
      Barva: barvaEl.value,
      Telefon: document.getElementById('eshopTelefon').value,
      'E-mail': document.getElementById('eshopEmail').value,
      Cena: kc(castka) + ' (včetně poštovného, sleva 5 %)',
      Platba: 'QR platba na účet ' + UCET + ', zpráva: ' + spd().zprava
    };
    stav.textContent = 'Odesílám objednávku…';
    fetch('https://formsubmit.co/ajax/doprava@partners-taxi.cz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (!r.ok) throw new Error('odeslání selhalo');
      stav.textContent = 'Objednávka byla odeslána na doprava@partners-taxi.cz. Zaplaťte prosím ' + kc(castka) + ' QR kódem výše; výroba začne po přijetí platby.';
    }).catch(function () {
      stav.textContent = 'Objednávku se nepodařilo odeslat. Napište nám prosím na doprava@partners-taxi.cz nebo zavolejte na 774 419 608.';
    });
  });
  function pridejZalozku() {
    var tlacitka = Array.prototype.slice.call(document.querySelectorAll('button, a'));
    var kontakt = tlacitka.filter(function (el) { return el.textContent.trim() === 'Kontakt'; });
    var vlozeno = false;
    kontakt.forEach(function (el) {
      if (!el.parentNode || el.parentNode.querySelector('[data-eshop-zalozka]')) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'E-shop';
      b.className = el.className;
      b.setAttribute('data-eshop-zalozka', '1');
      b.addEventListener('click', function () { otevri(); });
      el.parentNode.insertBefore(b, el);
      vlozeno = true;
    });
    return vlozeno;
  }
  if (!pridejZalozku()) {
    var pokusy = 0;
    var casovac = setInterval(function () {
      pokusy++;
      if (pridejZalozku() || pokusy > 20) clearInterval(casovac);
    }, 300);
  }
  window.addEventListener('hashchange', function () { if (location.hash === '#eshop') otevri(); });
  vykresliQr();
  if (location.hash === '#eshop') otevri();
})();
