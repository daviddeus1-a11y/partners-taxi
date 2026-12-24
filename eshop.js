/* E-shop Život saniťáka – partners-taxi.cz – galerie obrázků */
(function () {
  'use strict';
  var IBAN = 'CZ8708000000008216781359';
  var UCET = '8216781359/0800';
  var SUMUP = { 589: 'https://pay.sumup.com/r/s/QMXWYLYQ', 639: 'https://pay.sumup.com/r/s/QWFDOOSH', 999: 'https://pay.sumup.com/r/s/QQSCFH1W', 1149: 'https://pay.sumup.com/r/s/QASYT69U', 619: 'https://pay.sumup.com/r/s/QP3MH9SV', 529: 'https://pay.sumup.com/r/s/QRXZXLJG' };
  
  SUMUP[649]='https://pay.sumup.com/r/s/QR20YNC4';SUMUP[689]='https://pay.sumup.com/r/s/QZTBAQIV';SUMUP[779]='https://pay.sumup.com/r/s/QKW7JE1D';SUMUP[839]='https://pay.sumup.com/r/s/QDEZ9489';SUMUP[869]='https://pay.sumup.com/r/s/QUTHJHM6';SUMUP[979]='https://pay.sumup.com/r/s/QYYDKZOZ';   var LOOSTRA = 'https://zivot-sanitaka.merchsite.shop/en/catalog';
  var SPREADSHOP = 'https://zivot-sanitaka0.myspreadshop.de/';
  var VELIKOSTI = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];
  var BARVY = ['Černá','Bílá','Námořnická modrá','Šedá','Červená','Hnědá','Kelly Green','Orchidejově zelená','Pacifická šedá','Královská modrá','Písek','Nebeská modrá','Sportovně šedá','Městská khaki','Popelavá','Modrá Carolina','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Heliconia','Světle modrá','Světle růžová','Námořnická','Fialová','Královská','Sportovní šedá','Irská zelená'];
  var PRODUKTY = {     'cervene-triko-zivot-sanitaka-loostra': { nazev: 'Červené tričko Život saniťáka – krátký rukáv', cena: 589, cenaVelka: 639, barvy: ['Červená'], obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16589', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b34eae78-7f30-429b-8b3b-602ab7a7d8c1.png', popis: 'Červené tričko s krátkým rukávem a modrou hvězdou života – malý znak vpředu nalevo na hrudi a větší vzadu mezi lopatkami. Velikosti S–5XL. Cena včetně poštovného. Materiál: 100 % bavlna (Gildan 5000 Heavy Cotton).', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b34eae78-7f30-429b-8b3b-602ab7a7d8c1.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-83aaa544-2214-4940-a990-66ee848b4ff3.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-45bf20b7-51c9-4de7-95ad-e3f8347d1121.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-91fca9a7-789f-4cac-ba9e-b9c9afecb12a.png',popis:'Zadní strana z úhlu'}] },
    
    'mikina-srdce-na-ceste-velky-loostra': { nazev: 'Mikina Život saniťáka – Srdce na cestě (velký motiv)', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16355', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-9c846349-559e-4472-afad-b6a568934c66.png', popis: 'Mikina Gildan 18500 z Loostry s velkým motivem Srdce na cestě. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m².', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-9c846349-559e-4472-afad-b6a568934c66.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-f2b34ee9-de92-4adc-a76b-790648556d89.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-45327861-4527-4d8a-9d54-08945b06f8a1.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-2717348c-2cf2-4345-981d-0748b2887449.png',popis:'Zadní strana z úhlu'}] },
    'mikina-srdce-na-ceste-maly-loostra': { nazev: 'Mikina Život saniťáka – Srdce na cestě (malý motiv)', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16360', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-629e8b17-4f1c-43b8-ae45-a70f8e61bcf7.png', popis: 'Mikina Gildan 18500 z Loostry s malým motivem Srdce na cestě. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m².', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-629e8b17-4f1c-43b8-ae45-a70f8e61bcf7.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-7a6c0831-cc8d-42be-a2f2-c737b88fb2e1.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-df8ea566-417a-40df-b0bb-2a683a5d75c9.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-a20d594a-8c19-4cf1-bdf7-238b5b669e26.png',popis:'Zadní strana z úhlu'}] },
    'mikina-logo-loostra': { nazev: 'Mikina Život saniťáka – Logo Život saniťáka', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16359', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-32ceb402-82be-45d1-9184-51e99b545828.png', popis: 'Mikina Gildan 18500 z Loostry s logem Život saniťáka. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m².', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-32ceb402-82be-45d1-9184-51e99b545828.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-9ad4e2ec-50ad-433f-8c2e-0708d3455161.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-bc0106f0-b3d6-49b8-9dbd-c0641b56f82c.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-4d501416-2e2a-4e31-8d24-3e4f7d5d8c49.png',popis:'Zadní strana z úhlu'}] },
    'mikina-hvezda-zivota-loostra': { nazev: 'Mikina Život saniťáka – Hvězda života', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka.merchsite.shop/en/product/16358', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-ad083123-8ce7-45f2-a4d9-1e5c7af227cf.png', popis: 'Mikina Gildan 18500 z Loostry s motivem Hvězda života. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m².', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-ad083123-8ce7-45f2-a4d9-1e5c7af227cf.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-5f24aff6-583a-4581-a39d-c5e24894c67d.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-a09d7278-1379-40b9-b347-e9654f298b47.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-324e66ac-6dad-4c56-ad9e-617d402f1623.png',popis:'Zadní strana z úhlu'}] },
    'mikina-srdce-na-ceste-spreadshop': { nazev: 'Mikina Život saniťáka – Srdce na cestě (Spreadshop)', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka0.myspreadshop.de/srdce+na+cest%C4%9B-A69e0f6bd2a1bdc4c7b53b0ea?productType=1565&sellable=l2eL2LQZ1rHrgpnyVwzv-1565-23&appearance=2', obrazek: 'https://image.spreadshirtmedia.net/image-server/v1/products/DPT20A1259DPV1D32585172405550X0Y523W2147H1878/views/1/srdce-na-ceste-ekg-cervena.png?width=2000&height=2000&appearanceId=1259', popis: 'Mikina ze Spreadshopu s motivem Srdce na cestě. Materiál: 70 % organická bavlna, 30 % recyklovaný polyester, gramáž 300 g/m².', obrazky: [{src:'https://image.spreadshirtmedia.net/image-server/v1/products/DPT20A1259DPV1D32585172405550X0Y523W2147H1878/views/1/srdce-na-ceste-ekg-cervena.png?width=2000&height=2000&appearanceId=1259',popis:'Přední strana'},{src:'https://image.spreadshirtmedia.net/image-server/v1/products/DPT20A1259DPV1D32585172405550X0Y523W2147H1878/views/2/srdce-na-ceste-ekg-cervena.png?width=2000&height=2000&appearanceId=1259',popis:'Zadní strana (bez potisku)'},{src:'https://image.spreadshirtmedia.net/image-server/v1/products/DPT20A1259DPV1D32585172405550X0Y523W2147H1878/views/1/srdce-na-ceste-ekg-cervena.png?width=2000&height=2000&appearanceId=1259',popis:'Detail motivu',detail:true}] },
    'mikina-neuhybam-pomaham-spreadshop': { nazev: 'Mikina Život saniťáka – Neuhýbám Pomáhám', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka0.myspreadshop.de/neuh%C3%BDba%CC%81m+pom%C3%A1h%C3%A1m-A69e0f6e32a1bdc4c7b53b0f2?productType=1565&sellable=3YbN3VJ4Q5hLzE6Gq9oX-1565-23&appearance=2', obrazek: 'https://image.spreadshirtmedia.net/image-server/v1/products/DPT20A1269DPV1D32570153508236X0Y936W1553H2703/views/1/Neuh%C3%BDb%C3%A1m.%20Pom%C3%A1h%C3%A1m..png?width=2000&height=2000&appearanceId=1269', popis: 'Mikina ze Spreadshopu s motivem Neuhýbám Pomáhám. Materiál: 70 % organická bavlna, 30 % recyklovaný polyester, gramáž 300 g/m². Potisk je jen vpředu.' },
    'mikina-hvezda-ambulance-spreadshop': { nazev: 'Mikina Život saniťáka – Hvězda Ambulance', cena: 999, cenaVelka: 1149, obchod: 'https://zivot-sanitaka0.myspreadshop.de/hv%C4%9Bzda+ambulance-A69e0f5b82a1bdc4c7b53afc9?productType=1565&sellable=D8lYbG9zJkS5jV6wR4pQ-1565-23&appearance=2', obrazek: 'https://image.spreadshirtmedia.net/image-server/v1/products/DPT20A1259DPV1D32585172154771X0Y523W2147H1878/views/1/hvezda-ambulance-had.png?width=2000&height=2000&appearanceId=1259', popis: 'Mikina ze Spreadshopu s motivem Hvězda Ambulance. Materiál: 70 % organická bavlna, 30 % recyklovaný polyester, gramáž 300 g/m². Potisk je jen vpředu.' },
    termohrnek: { nazev: 'Termohrnek 550 ml', cena: 619, obchod: 'https://zivot-sanitaka0.myspreadshop.de/hv%C4%9Bzda+ambulance-A69e0f5b82a1bdc4c7b53afc9?productType=DPT-5500&sellable=D8lYbG9zJkS5jV6wR4pQ-DPT-5500-1&appearance=2', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b05e8a67-a763-4883-aedc-459c829d18a8.png', popis: 'Termohrnek o objemu 550 ml s motivem Život saniťáka. Materiál: nerezová ocel a plast, silikonový pásek na přenášení, dvojité stěny a víčko.', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b05e8a67-a763-4883-aedc-459c829d18a8.png',popis:'Přední strana s potiskem'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-102b355d-2623-4faf-9fc4-f52ef871bf59.png',popis:'Boční pohled'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-e00e7c9d-7897-4f2c-9121-6c8b085c1f54.png',popis:'Opačná strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-eae5e7bc-19e9-4eb3-a259-7f3c32c1c319.png',popis:'Detail'}] },
    ksiltovka: { nazev: 'Kšiltovka', cena: 529, obchod: 'https://zivot-sanitaka0.myspreadshop.de/hv%C4%9Bzda+ambulance-A69e0f5b82a1bdc4c7b53afc9?productType=DPT-1000&sellable=D8lYbG9zJkS5jV6wR4pQ-DPT-1000-1&appearance=2', obrazek: 'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-189d2ce9-6789-4e97-85f6-76dc35247a22.png', popis: 'Kšiltovka s motivem Život saniťáka. Materiál: 100 % bavlna chino, nastavitelný pásek s kovovou sponou.', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-8a9bdb4b-a4e4-4faa-9f03-d10903be2eb7.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-501334da-e7db-4d13-9f35-383445aaa5c9.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-189d2ce9-6789-4e97-85f6-76dc35247a22.png',popis:'Boční pohled'}] }
  };
  PRODUKTY['triko-neuhybam-pomaham-loostra']={nazev:'Tričko Život saniťáka – Neuhýbám, pomáhám',cena:649,cenaVelka:689,barvy:['Černá','Hnědá','Kelly Green','Námořnická modrá','Orchidejově zelená','Pacifická šedá','Červená','Královská modrá','Písek','Nebeská modrá','Sportovně šedá','Městská khaki','Bílá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16647',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-2a663045-6996-4487-b54c-29fb0787033e.png',velikosti:['XS','S','M','L','XL','2XL','3XL'],popis: 'Tričko B&C E190, motiv Neuhýbám, pomáhám. Velikosti XS–3XL, všechny barvy. Materiál: 100 % předsražená česaná bavlna, gramáž 185 g/m² (melírované barvy s příměsí viskózy).', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-2a663045-6996-4487-b54c-29fb0787033e.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-30d723c8-eb06-4ccb-87c6-b95f11eab4f1.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-744910d2-66f6-4169-818f-e32a7a576e94.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-44ce84fd-26e3-427f-a0f7-5253b91089a3.png',popis:'Zadní strana z úhlu'}] };PRODUKTY['mikina-bez-kapuce-neuhybam-loostra']={nazev:'Mikina bez kapuce Život saniťáka – Neuhýbám, pomáhám',cena:779,cenaVelka:839,barvy:['Popelavá','Černá','Modrá Carolina','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Heliconia','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Královská','Písek','Sportovní šedá','Bílá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16648',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-95be072e-72e9-41c6-8a31-551cb31243f7.png',obrazek2:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-ec3a7f65-04ca-4bea-af47-e16ed2ff1d9e.png',popis: 'Mikina Gildan 18000 bez kapuce, motiv Neuhýbám, pomáhám. Velikosti S–5XL včetně 3XL, včetně bílé barvy. Barva Sand (Písek) jen S–2XL, bez 3XL. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m² (melírované barvy 60 % polyester, 40 % bavlna).', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-95be072e-72e9-41c6-8a31-551cb31243f7.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-ec3a7f65-04ca-4bea-af47-e16ed2ff1d9e.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-0ea745fa-eedb-4fef-9d9f-42d13ba47391.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-cc4b130d-5f9f-4d77-bee4-7eb4fd014e19.png',popis:'Zadní strana z úhlu'}] };PRODUKTY['mikina-kapuce-srdce-na-ceste-loostra']={nazev:'Mikina s kapucí Život saniťáka – Srdce na cestě',cena:869,cenaVelka:979,barvy:['Popelavá','Černá','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Irská zelená','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Sportovní šedá','Bílá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16645',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-e4220e12-ea06-435b-9392-2e403fdbed75.png',popis: 'Mikina s kapucí Gildan 18500, motiv Srdce na cestě. Velikosti S–5XL včetně 3XL. Barvy Caroline Blue, Royal, Sand a Orange nejsou v nabídce. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m².', obrazky: [{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-e4220e12-ea06-435b-9392-2e403fdbed75.png',popis:'Přední strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-2845bfb0-6138-40f9-9159-ff18fa87adcc.png',popis:'Zadní strana'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-92ee9687-7c07-479f-a4f3-1e2d810cc6cd.png',popis:'Přední strana z úhlu'}, {src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-31f06515-fc15-46c6-a125-a908527fb95a.png',popis:'Zadní strana z úhlu'}] };PRODUKTY['cervene-triko-zdravotnicka-dopravni-sluzba']={nazev:'Červené tričko Život saniťáka – Zdravotnická dopravní služba',cena:589,cenaVelka:639,barvy:['Červená'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16864',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-12553c1d-2739-4990-ba80-250018cda2fd.png',popis:'Červené unisex tričko s krátkým rukávem. Vpředu malý nápis Zdravotnická dopravní služba s modrou hvězdou života na levé straně hrudi, vzadu velký nápis Zdravotnická dopravní služba a modrá hvězda života. Materiál: 100 % bavlna (Gildan 5000 Heavy Cotton). Velikosti S–5XL včetně 3XL. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-12553c1d-2739-4990-ba80-250018cda2fd.png',popis:'Přední strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-e87aea6a-d019-445f-9ca4-053f3d1ddd90.png',popis:'Zadní strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-ecfbf9ba-5910-4ea2-a217-9324da1e1628.png',popis:'Přední strana z úhlu'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-829f73ff-c3cf-436e-8f00-6a7f874f369c.png',popis:'Zadní strana z úhlu'}]};
PRODUKTY['modre-triko-zdravotnicka-dopravni-sluzba']={nazev:'Modré tričko Život saniťáka – Zdravotnická dopravní služba',cena:589,cenaVelka:639,barvy:['Královská modrá', 'Černá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16866',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b977d902-1a24-41e5-850c-dde8da51d584.png',popis:'Modré unisex tričko s krátkým rukávem. Vpředu malý nápis Zdravotnická dopravní služba s hvězdou života na levé straně hrudi, vzadu velký nápis Zdravotnická dopravní služba a hvězda života. Materiál: 100 % bavlna (Gildan 5000 Heavy Cotton). Velikosti S–5XL včetně 3XL. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b977d902-1a24-41e5-850c-dde8da51d584.png',popis:'Přední strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-fbe21f96-af3c-4b18-a687-deb50db57cba.png',popis:'Zadní strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-c0205ba4-076b-4944-8af2-8186a5943cc7.png',popis:'Přední strana z úhlu'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-32e468bb-8683-4ca0-babc-55ca7ed701af.png',popis:'Zadní strana z úhlu'}]};
PRODUKTY['cervene-triko-ambulance']={nazev:'Červené tričko Život saniťáka – AMBULANCE',cena:589,cenaVelka:639,barvy:['Červená', 'Černá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16869',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-9b582e74-8556-44dd-a325-f69ec9e76a51.png',popis:'Červené unisex tričko s krátkým rukávem. Vpředu malý nápis AMBULANCE s modrou hvězdou života, vzadu velký nápis AMBULANCE a modrá hvězda života. Materiál: 100 % bavlna (Gildan 5000 Heavy Cotton). Velikosti S–5XL včetně 3XL. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-9b582e74-8556-44dd-a325-f69ec9e76a51.png',popis:'Přední strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-55d00ede-c1c4-4b1f-b0d3-48481c4f8c89.png',popis:'Zadní strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-5f9e07f5-c382-410c-a553-8b4adebab8d4.png',popis:'Přední strana z úhlu'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-bda30e0b-af9b-43f2-9f06-6c9d5eb43a88.png',popis:'Zadní strana z úhlu'}]};
PRODUKTY['cervene-triko-medical-transport-service']={nazev:'Červené tričko Život saniťáka – Medical Transport Service',cena:589,cenaVelka:639,barvy:['Červená', 'Černá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16871',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-888e475a-2d7b-4f44-b812-c3d172a538a9.png',popis:'Červené unisex tričko s krátkým rukávem. Vpředu malý nápis Medical Transport Service s modrou hvězdou života na levé straně hrudi, vzadu velký nápis Medical Transport Service a modrá hvězda života. Materiál: 100 % bavlna (Gildan 5000 Heavy Cotton). Velikosti S–5XL včetně 3XL. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-888e475a-2d7b-4f44-b812-c3d172a538a9.png',popis:'Přední strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-8dff936c-3e16-471a-83d4-51b3153a560d.png',popis:'Zadní strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-4d5c7927-3d12-420e-9831-a5d4206b016a.png',popis:'Přední strana z úhlu'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-75fd5923-1d61-479f-88a5-49eba6466d52.png',popis:'Zadní strana z úhlu'}]};
PRODUKTY['cervena-mikina-bez-kapuce-medical-transport-service']={nazev:'Červená mikina bez kapuce Život saniťáka – Medical Transport Service',cena:779,cenaVelka:839,barvy:['Červená', 'Bílá'],obchod:'https://zivot-sanitaka.merchsite.shop/en/product/16872',obrazek:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-a8cf0d05-8778-4b4c-9723-4e9267124b57.png',popis:'Červená mikina bez kapuce. Vpředu malý nápis Medical Transport Service s modrou hvězdou života na levé straně hrudi, vzadu velký nápis Medical Transport Service a modrá hvězda života. Materiál: 50 % bavlna, 50 % polyester (Gildan 18000 HeavyBlend), gramáž 271 g/m². Velikosti S–5XL včetně 3XL. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-a8cf0d05-8778-4b4c-9723-4e9267124b57.png',popis:'Přední strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-b2369550-f39f-4a6b-a6f7-6a00b3097d45.png',popis:'Zadní strana'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-f1298050-b84f-459f-93d0-1565332e2f15.png',popis:'Přední strana z úhlu'},{src:'https://zivot-sanitaka.merchsite.shop/_assets/mockups/exports/export-43379281-c24d-48f9-b7f1-391ff44714af.png',popis:'Zadní strana z úhlu'}]};
PRODUKTY['mikina-kapuce-zivot-tezky-snek']={nazev:'Mikina s kapucí – Život je těžký, ale skvělý (šnek)',cena:999,cenaVelka:1149,barvy:['Popelavá','Černá','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Irská zelená','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Sportovní šedá','Bílá'],obrazek:'mikina-zivot-tezky-snek.jpg',popis:'Mikina s kapucí Gildan 18500 s motivem šneka nesoucího kámen a nápisem Život je těžký, ale skvělý. Potisk vpředu. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m². Velikosti S–5XL včetně 3XL, 14 barev. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'mikina-zivot-tezky-snek.jpg',popis:'Přední strana'},{src:'mikina-zivot-tezky-snek-zadek.jpg',popis:'Zadní strana'},{src:'mikina-zivot-tezky-snek-bok.jpg',popis:'Boční pohled'}]};
PRODUKTY['mikina-bez-kapuce-zivot-tezky-snek']={nazev:'Mikina bez kapuce – Život je těžký, ale skvělý (šnek)',cena:779,cenaVelka:839,barvy:['Popelavá','Černá','Modrá Carolina','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Heliconia','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Královská','Sportovní šedá','Bílá'],obrazek:'mikina-bez-kapuce-zivot-tezky-snek.jpg',popis:'Mikina bez kapuce Gildan 18000 s motivem šneka nesoucího kámen a nápisem Život je těžký, ale skvělý. Potisk vpředu. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m². Velikosti S–5XL včetně 3XL, 16 barev. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'mikina-bez-kapuce-zivot-tezky-snek.jpg',popis:'Přední strana'},{src:'mikina-bez-kapuce-zivot-tezky-snek-zadek.jpg',popis:'Zadní strana'},{src:'mikina-bez-kapuce-zivot-tezky-snek-bok.jpg',popis:'Boční pohled'}]};
PRODUKTY['mikina-bez-kapuce-zivot-tezky-hora']={nazev:'Mikina bez kapuce – Život je těžký, ale skvělý (hora)',cena:779,cenaVelka:839,barvy:['Popelavá','Černá','Modrá Carolina','Dřevěné uhlí','Tmavý vřes','Lesní zelená','Zlatá','Heliconia','Světle modrá','Světle růžová','Námořnická','Fialová','Červená','Královská','Sportovní šedá','Bílá'],obrazek:'mikina-bez-kapuce-zivot-tezky-hora.jpg',popis:'Mikina bez kapuce Gildan 18000 s motivem hory s planetou a nápisem Život je těžký, ale skvělý. Potisk vpředu. Materiál: 50 % bavlna, 50 % polyester, gramáž 271 g/m². Velikosti S–5XL včetně 3XL, 16 barev. Cena včetně poštovného. Je možná výroba na přání.',obrazky:[{src:'mikina-bez-kapuce-zivot-tezky-hora.jpg',popis:'Přední strana'},{src:'mikina-bez-kapuce-zivot-tezky-hora-zadek.jpg',popis:'Zadní strana'},{src:'mikina-bez-kapuce-zivot-tezky-hora-bok.jpg',popis:'Boční pohled'}]};
function cena(id, velikost) {
    var p = PRODUKTY[id];
    var zaklad = (p.cenaVelka && ['3XL', '4XL', '5XL'].indexOf(velikost) >= 0) ? p.cenaVelka : p.cena;
    var kodElCena = document.getElementById('eshopSlevovyKod'); return Math.max(0, zaklad - ((window.__eshopOverenyKod && kodElCena && kodElCena.value.trim().toUpperCase() === window.__eshopOverenyKod) ? 50 : 0));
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
    '.eshopZalozky{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 20px}',
    '.eshopZalozka{flex:1 1 120px;border:2px solid #22c55e;background:transparent;color:#dcfce7;border-radius:12px;padding:13px 10px;font-size:17px;font-weight:800;cursor:pointer}',
    '.eshopZalozka.aktivni{background:#16a34a;color:#fff}',
    '.eshopZalozka:hover{background:#14532d;color:#fff}',
    '.eshopMrizka{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}',
    '.eshopKarta{background:rgba(255,255,255,.05);border:1px solid rgba(34,197,94,.45);border-radius:16px;padding:18px;display:flex;flex-direction:column}',
    '.eshopGalerie{margin:0 0 14px}', '.eshopFoto{cursor:zoom-in}', '#eshopLightbox{position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:100000;display:none;align-items:center;justify-content:center}', '#eshopLightbox.otevreno{display:flex}', '#eshopLightbox img{max-width:96vw;max-height:88vh;object-fit:contain;border-radius:10px}', '.eshopLightboxBtn{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:52px;border-radius:50%;border:1px solid #22c55e;background:rgba(0,0,0,.6);color:#fff;font-size:30px;cursor:pointer}', '#eshopLightboxPredchozi{left:14px}', '#eshopLightboxDalsi{right:14px}', '#eshopLightboxZavrit{position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:1px solid #22c55e;background:rgba(0,0,0,.6);color:#fff;font-size:24px;cursor:pointer}', '#eshopLightboxPopis{position:absolute;bottom:16px;left:0;right:0;text-align:center;color:#dcfce7;font-size:15px}',
    '.eshopFotoObal{overflow:hidden;border-radius:12px;background:#f2f2f2;aspect-ratio:1}',
    '.eshopFoto{width:100%;height:100%;object-fit:contain;display:block;transition:transform .25s}',
    '.eshopFoto.detail{transform:scale(1.9)}',
    '.eshopGalerieOvladani{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}',
    '.eshopGalerieOvladani button{width:36px;height:36px;border-radius:50%;border:1px solid #22c55e;background:transparent;color:#bbf7d0;font-size:20px;font-weight:800;cursor:pointer}',
    '.eshopGaleriePopis{font-size:13px;color:#dcfce7;text-align:center;flex:1}',
    '.eshopNahledy{display:flex;gap:8px}',
    '.eshopNahled{flex:1;padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;background:#f2f2f2;cursor:pointer}',
    '.eshopNahled.aktivni{border-color:#22c55e}',
    '.eshopNahled img{width:100%;aspect-ratio:1;object-fit:contain;display:block}',
    '.eshopNahled img.detail{transform:scale(1.9)}',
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
  function galerie(p) {
    var snimky = p.obrazky && p.obrazky.length ? p.obrazky : [
      { src: p.obrazek, popis: 'Přední strana / motiv', detail: false },
      p.obrazek2 ? { src: p.obrazek2, popis: 'Další pohled / jiná barva', detail: false } : { src: p.obrazek, popis: 'Detail motivu', detail: true },
      { src: p.obrazek, popis: p.obrazek2 ? 'Detail motivu' : 'Celkový pohled', detail: !!p.obrazek2 }
    ];
    var nahledy = snimky.map(function (s, i) {
      return '<button type="button" class="eshopNahled' + (i === 0 ? ' aktivni' : '') + '" data-galerie-nahled data-src="' + s.src + '" data-popis="' + s.popis + '" data-detail="' + (s.detail ? '1' : '') + '" aria-label="' + s.popis + '"><img class="' + (s.detail ? 'detail' : '') + '" src="' + s.src + '" alt="' + p.nazev + ' – ' + s.popis + '" loading="lazy"></button>';
    }).join('');
    var foto = '<div class="eshopFotoObal"><img class="eshopFoto" data-galerie-foto title="Klikněte pro zvětšení obrázku" src="' + snimky[0].src + '" alt="' + p.nazev + '" loading="lazy"></div>';
    if (snimky.length < 2) return '<div class="eshopGalerie">' + foto + '</div>';
    return '<div class="eshopGalerie">' + foto +
      '<div class="eshopGalerieOvladani"><button type="button" data-galerie-predchozi aria-label="Předchozí obrázek">‹</button>' +
      '<span class="eshopGaleriePopis" data-galerie-popis>' + snimky[0].popis + '</span>' +
      '<button type="button" data-galerie-dalsi aria-label="Další obrázek">›</button></div>' +
      '<div class="eshopNahledy">' + nahledy + '</div></div>';
  }
  function kategorie(id) {
    var n = (id + ' ' + PRODUKTY[id].nazev).toLowerCase();
    if (n.indexOf('mikina') >= 0) return 'mikiny';
    if (n.indexOf('triko') >= 0 || n.indexOf('tričko') >= 0) return 'tricka';
    if (n.indexOf('ksiltovka') >= 0 || n.indexOf('kšiltovka') >= 0 || n.indexOf('cepice') >= 0 || n.indexOf('čepice') >= 0) return 'cepice';
    return 'ostatni';
  }
  function karta(id) {
    var p = PRODUKTY[id];
    var poznamka = p.cenaVelka ? (p.velikosti ? 'Velikosti XS–3XL, 3XL: ' : 'Velikosti 3XL–5XL: ') + kc(p.cenaVelka) + '. Cena po slevě, včetně poštovného.' : 'Cena po slevě, včetně poštovného.';
    var vyber = p.cenaVelka ?
      '<label>Velikost<select data-eshop-velikost>' + moznosti(p.velikosti || VELIKOSTI, 'M') + '</select></label>' +
      '<label>Barva<select data-eshop-barva>' + moznosti(p.barvy || BARVY, p.barvy ? p.barvy[0] : 'Černá') + '</select></label>' : '';
    return '<div class="eshopKarta" data-eshop-kategorie="' + kategorie(id) + '">' + galerie(p) +
      '<h3>' + p.nazev + '</h3><div class="eshopCena">' + kc(p.cena) + '</div>' +
      '<p class="eshopPozn">' + poznamka + '</p><p class="eshopPozn">🎁 Výhoda nákupu u nás: ke každé zaplacené objednávce dostanete e-mailem jednorázový kupón na 50 Kč slevu na další nákup (platnost 3 měsíce).</p><p>' + p.popis + (p.popis.indexOf('Je možná výroba na přání.') >= 0 ? '' : ' Je možná výroba na přání.') + '</p>' + vyber +
      '<button type="button" class="eshopBtn" style="margin-top:auto" data-eshop-produkt="' + id + '">Koupit přímo u nás se slevou 5 %</button>' +
      '</div>';
  }
  var overlay = document.createElement('div');
  overlay.id = 'eshopOverlay';
  overlay.innerHTML =
    '<div class="eshopBox" role="dialog" aria-modal="true" aria-label="E-shop Život saniťáka">' +
    '<button type="button" class="eshopZavrit" id="eshopZavrit" aria-label="Zavřít">×</button>' +
    '<h2>E-shop Život saniťáka</h2>' +
    '<p>Merch Život saniťáka. Ceny jsou konečné, včetně poštovného.</p>' +
    '<div class="eshopSleva">Osobní sleva 5 % při nákupu přímo u nás</div>' +
    '<div class="eshopZalozky" role="tablist" aria-label="Kategorie E-shopu">' +
    '<button type="button" class="eshopZalozka aktivni" data-eshop-zalozka-kategorie="mikiny" role="tab" aria-selected="true">Mikiny</button>' +
    '<button type="button" class="eshopZalozka" data-eshop-zalozka-kategorie="tricka" role="tab" aria-selected="false">Trička</button>' +
    '<button type="button" class="eshopZalozka" data-eshop-zalozka-kategorie="cepice" role="tab" aria-selected="false">Čepice</button>' +
    '<button type="button" class="eshopZalozka" data-eshop-zalozka-kategorie="ostatni" role="tab" aria-selected="false">Ostatní</button></div>' +
    '<div class="eshopMrizka">' + Object.keys(PRODUKTY).map(karta).join('') + '</div>' +
    '<form class="eshopForm" id="eshopForm">' +
    '<h3>Objednávka přímo u nás se slevou 5 %</h3>' +
    '<label for="eshopJmeno">Jméno a příjmení</label><input id="eshopJmeno" name="jmeno" required autocomplete="name">' +
    '<label for="eshopAdresa">Adresa (ulice, číslo popisné, město, PSČ)</label><textarea id="eshopAdresa" name="adresa" rows="2" required autocomplete="street-address"></textarea>' +
    '<label for="eshopProdukt">Produkt</label><select id="eshopProdukt" name="produkt">' +
    Object.keys(PRODUKTY).map(function (id) { var p = PRODUKTY[id]; return '<option value="' + id + '">' + p.nazev + ' – ' + kc(p.cena) + (p.cenaVelka ? ' (' + (p.velikosti ? '3XL ' : '3XL–5XL ') + kc(p.cenaVelka) + ')' : '') + '</option>'; }).join('') + '</select>' +
    '<label for="eshopVelikost">Velikost</label><select id="eshopVelikost" name="velikost"><option value="">–</option>' + moznosti(VELIKOSTI, '') + '</select>' +
    '<label for="eshopBarva">Barva</label><select id="eshopBarva" name="barva">' + moznosti(BARVY, 'Černá') + '</select>' +
    '<label for="eshopTelefon">Telefon</label><input id="eshopTelefon" name="telefon" type="tel" required autocomplete="tel">' +
    '<label for="eshopEmail">E-mail</label><input id="eshopEmail" name="email" type="email" required autocomplete="email"><label for="eshopSlevovyKod">Slevový kód (nepovinné)</label><input id="eshopSlevovyKod" name="slevovyKod" type="text" placeholder="PT50-XXXXXXXX" autocomplete="off" style="text-transform:uppercase"><button type="button" id="eshopOveritKod" class="eshopBtn" style="margin-top:8px">Ověřit slevový kód</button><p id="eshopKodStav" class="eshopPozn"></p><p class="eshopPozn">🎁 Ke každé zaplacené objednávce dostanete e-mailem jednorázový kupón na 50 Kč na další nákup (platnost 3 měsíce).</p>' +
    '<div class="eshopQr"><div id="eshopQrKod" aria-label="QR kód pro platbu"></div>' +
    '<div><strong>Platba předem QR kódem</strong><br>Částka: <strong id="eshopCastka"></strong><br>' +
    'Účet České spořitelny: ' + UCET + '<br>Zpráva pro příjemce: <span id="eshopZprava"></span><br>' +
    'Naskenujte QR kód v bankovní aplikaci. Výroba začne po přijetí platby.</div></div>' +
    '<div class="eshopQr" id="eshopSumupBox"><div><strong>Platba kartou online přes SumUp</strong><br>Částka: <strong id="eshopSumupCastka"></strong><br>Nejdřív odešlete objednávku tlačítkem níže, potom zaplaťte kartou online. Výroba začne po přijetí platby.</div>' +
    '<a id="eshopSumup" class="eshopBtn" style="width:auto;padding:14px 22px" href="#" target="_blank" rel="noopener">Zaplatit kartou online přes SumUp</a></div>' +
    '<button type="submit" class="eshopBtn" style="margin-top:16px">Odeslat objednávku</button>' +
    '<div id="eshopStav" role="status"></div></form>' +
    '<div class="eshopPodminky"><h3>Podmínky přímého prodeje</h3>' +
    '<p>Prodávající: David Deus, IČO 72663162. Objednávka se odesílá formulářem výše na e-mail doprava@partners-taxi.cz. ' +
    'Platba probíhá předem QR platbou na podnikatelský účet České spořitelny, nebo kartou online přes SumUp (odkaz výše); účet pro QR platbu je ' + UCET + '; ceny jsou konečné včetně poštovného a slevy 5 % při nákupu přímo u nás. ' +
    'Výroba zboží začíná až po přijetí platby. Dodací lhůtu vám potvrdíme e-mailem po přijetí objednávky a platby; zboží zasíláme poštou na adresu uvedenou v objednávce. ' +
    'Od smlouvy můžete odstoupit do 14 dnů od převzetí zboží, a to e-mailem na doprava@partners-taxi.cz; zboží vraťte nepoškozené a nepoužité, peníze vrátíme do 14 dnů od doručení vráceného zboží. ' +
    'Reklamaci vadného zboží uplatněte e-mailem na doprava@partners-taxi.cz s popisem vady a fotografií; reklamaci vyřídíme bez zbytečného odkladu, nejpozději do 30 dnů.</p></div>' +
    '</div>';
  document.body.appendChild(overlay);
  function zobrazKategorii(kat) {
    overlay.querySelectorAll('[data-eshop-zalozka-kategorie]').forEach(function (b) {
      var aktivni = b.getAttribute('data-eshop-zalozka-kategorie') === kat;
      b.classList.toggle('aktivni', aktivni);
      b.setAttribute('aria-selected', aktivni ? 'true' : 'false');
    });
    overlay.querySelectorAll('.eshopKarta[data-eshop-kategorie]').forEach(function (k) {
      k.style.display = k.getAttribute('data-eshop-kategorie') === kat ? '' : 'none';
    });
  }
  overlay.querySelectorAll('[data-eshop-zalozka-kategorie]').forEach(function (b) {
    b.addEventListener('click', function () { zobrazKategorii(b.getAttribute('data-eshop-zalozka-kategorie')); });
  });
  zobrazKategorii('mikiny');
  function zobrazSnimek(galerieEl, index) {
    var nahledy = Array.prototype.slice.call(galerieEl.querySelectorAll('[data-galerie-nahled]'));
    if (!nahledy.length) return;
    var i = (index + nahledy.length) % nahledy.length;
    var nahled = nahledy[i];
    var foto = galerieEl.querySelector('[data-galerie-foto]');
    foto.src = nahled.getAttribute('data-src');
    foto.classList.toggle('detail', nahled.getAttribute('data-detail') === '1');
    galerieEl.querySelector('[data-galerie-popis]').textContent = nahled.getAttribute('data-popis') + ' (' + (i + 1) + '/' + nahledy.length + ')';
    nahledy.forEach(function (n, j) { n.classList.toggle('aktivni', j === i); });
    galerieEl.setAttribute('data-galerie-index', i);
  }
  overlay.querySelectorAll('.eshopGalerie').forEach(function (g) { zobrazSnimek(g, 0); });
  overlay.addEventListener('click', function (e) {
    var fotoKlik = e.target.closest('[data-galerie-foto]'); if (fotoKlik) { otevriLightbox(fotoKlik.closest('.eshopGalerie')); return; } var nahled = e.target.closest('[data-galerie-nahled]');
    var nahled = e.target.closest('[data-galerie-nahled]'); var predchozi = e.target.closest('[data-galerie-predchozi]');
    var dalsi = e.target.closest('[data-galerie-dalsi]');
    if (nahled) {
      var g1 = nahled.closest('.eshopGalerie');
      zobrazSnimek(g1, Array.prototype.indexOf.call(g1.querySelectorAll('[data-galerie-nahled]'), nahled));
    } else if (predchozi || dalsi) {
      var g2 = (predchozi || dalsi).closest('.eshopGalerie');
      zobrazSnimek(g2, parseInt(g2.getAttribute('data-galerie-index') || '0', 10) + (dalsi ? 1 : -1));
    }
  });
  var produktEl = document.getElementById('eshopProdukt');
  var velikostEl = document.getElementById('eshopVelikost');
  var barvaEl = document.getElementById('eshopBarva');
  function spd(cislo, vs) {
    var p = PRODUKTY[produktEl.value];
    var castka = cena(produktEl.value, velikostEl.value).toFixed(2);
    var zprava = (cislo || ('E-shop Zivot sanitaka ' + p.nazev)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7E]/g, '-').slice(0, 60);
    return { text: 'SPD*1.0*ACC:' + IBAN + '*AM:' + castka + '*CC:CZK*MSG:' + zprava + (vs ? '*X-VS:' + vs : ''), zprava: zprava };
  }
  function seznamVelikosti(){var p=PRODUKTY[produktEl.value];if(!p.cenaVelka)return[];var s=(p.velikosti||VELIKOSTI).slice();if(produktEl.value==='mikina-bez-kapuce-neuhybam-loostra'&&barvaEl.value==='Písek')s=s.filter(function(v){return['3XL','4XL','5XL'].indexOf(v)<0;});return s;}function obnovVelikosti(){var s=seznamVelikosti();var cur=velikostEl.value;velikostEl.innerHTML='<option value="">–</option>'+s.map(function(v){return'<option'+(v===cur?' selected':'')+'>'+v+'</option>';}).join('');if(s.indexOf(cur)<0)velikostEl.value=s.indexOf('M')>=0?'M':'';}function vykresliQr(cislo, vs) { obnovVelikosti(); if (PRODUKTY[produktEl.value].cenaVelka && !velikostEl.value) velikostEl.value = 'M';
    var q = spd(cislo, vs);
    document.getElementById('eshopCastka').textContent = kc(cena(produktEl.value, velikostEl.value));
    var sumupCastka = cena(produktEl.value, velikostEl.value); var sumupOdkaz = SUMUP[sumupCastka]; var sumupBox = document.getElementById('eshopSumupBox'); if (sumupBox) { sumupBox.style.display = sumupOdkaz ? '' : 'none'; if (sumupOdkaz) { document.getElementById('eshopSumup').href = sumupOdkaz; document.getElementById('eshopSumupCastka').textContent = kc(sumupCastka); } }
    document.getElementById('eshopZprava').textContent = cislo ? ('Číslo objednávky / zpráva pro příjemce: ' + cislo + ' · Variabilní symbol: ' + vs) : (q.zprava + ' (po odeslání objednávky QR kód doplníme o unikátní číslo objednávky)');
    var box = document.getElementById('eshopQrKod');
    box.innerHTML = '';
    if (window.QRCode) {
      try { new QRCode(box, { text: q.text, width: 170, height: 170, correctLevel: QRCode.CorrectLevel.M }); if (!box.firstChild) throw new Error('QR'); } catch (e) { box.innerHTML = '<img alt="QR kód pro platbu" width="170" height="170" src="https://api.qrserver.com/v1/create-qr-code/?size=340x340&margin=8&data=' + encodeURIComponent(q.text) + '">'; }
    } else {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
      s.onload = function () { vykresliQr(cislo, vs); }; s.onerror = function () { box.innerHTML = '<img alt="QR kód pro platbu" width="170" height="170" src="https://api.qrserver.com/v1/create-qr-code/?size=340x340&margin=8&data=' + encodeURIComponent(q.text) + '">'; };
      document.head.appendChild(s);
    }
  }
  produktEl.addEventListener('change', function () {
    obnovVelikosti(); if (PRODUKTY[produktEl.value].cenaVelka && !velikostEl.value) velikostEl.value = 'M';
    if (!PRODUKTY[produktEl.value].cenaVelka) velikostEl.value = ''; if (PRODUKTY[produktEl.value].barvy) barvaEl.value = PRODUKTY[produktEl.value].barvy[0];
    vykresliQr();
  });
  barvaEl.addEventListener('change', function () { obnovVelikosti(); vykresliQr(); }); velikostEl.addEventListener('change', function () { vykresliQr(); });
    var __eshopPocitano=false;
  function pocitejEshop(){ if(__eshopPocitano) return; __eshopPocitano=true; try{ var d=new Date(); var k='eshop-view-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); fetch('https://abacus.jasoncameron.dev/hit/partners-taxi.cz/'+k).catch(function(){}); }catch(e){} }
function otevri(produkt) {
    pocitejEshop();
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
      if (barva) barvaEl.value = barva.value; obnovVelikosti(); if (v && seznamVelikosti().indexOf(v.value) >= 0) velikostEl.value = v.value; vykresliQr(); document.getElementById('eshopForm').scrollIntoView({ behavior: 'smooth' });
    });
  });
  var kodEl = document.getElementById('eshopSlevovyKod'); var kodStavEl = document.getElementById('eshopKodStav'); document.getElementById('eshopOveritKod').addEventListener('click', function () { var kod = kodEl.value.trim().toUpperCase(); kodEl.value = kod; if (!kod) { kodStavEl.textContent = 'Zadejte prosím slevový kód.'; return; } kodStavEl.textContent = 'Ověřuji kód…'; fetch('/api/eshop-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ akce: 'overit-kupon', kod: kod }) }).then(function (r) { return r.json(); }).then(function (odpoved) { if (odpoved.ok) { window.__eshopOverenyKod = kod; kodStavEl.textContent = '✅ Kód je platný: sleva 50 Kč byla odečtena z ceny i QR platby. Kód se uplatní při odeslání objednávky a lze ho použít jen jednou.'; } else { window.__eshopOverenyKod = ''; kodStavEl.textContent = '❌ ' + (odpoved.error || 'Slevový kód není platný.'); } vykresliQr(); }).catch(function (chyba) { window.__eshopOverenyKod = ''; kodStavEl.textContent = '❌ Kód se nepodařilo ověřit, zkuste to prosím znovu.'; vykresliQr(); }); }); kodEl.addEventListener('input', function () { if (kodEl.value.trim().toUpperCase() !== window.__eshopOverenyKod) { window.__eshopOverenyKod = ''; kodStavEl.textContent = ''; vykresliQr(); } }); document.getElementById('eshopForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var stav = document.getElementById('eshopStav');
    var p = PRODUKTY[produktEl.value];
    var castka = cena(produktEl.value, velikostEl.value);
    var data = { produktId: produktEl.value, jmeno: document.getElementById('eshopJmeno').value, adresa: document.getElementById('eshopAdresa').value, velikost: velikostEl.value || '-', barva: barvaEl.value, telefon: document.getElementById('eshopTelefon').value, email: document.getElementById('eshopEmail').value, slevovyKod: document.getElementById('eshopSlevovyKod').value.trim().toUpperCase() }; var puvodniData = {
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
    fetch('/api/eshop-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (odpoved) { if (!r.ok || !odpoved.ok) throw new Error(odpoved.error || 'odeslání selhalo'); return odpoved; }); }).then(function (odpoved) {
      window.__eshopOverenyKod = odpoved.slevovyKod || ''; vykresliQr(odpoved.cisloObjednavky, odpoved.variabilniSymbol); var odeslatBtn = document.querySelector('#eshopForm button[type="submit"]'); if (odeslatBtn) { odeslatBtn.disabled = true; odeslatBtn.textContent = 'Objednávka odeslána ✓'; }
      stav.innerHTML = '✅ Objednávka č. <b>' + odpoved.cisloObjednavky + '</b> byla přijata. Potvrzení s číslem objednávky, produktem, cenou a pokyny k platbě jsme poslali na váš e-mail. Zaplaťte prosím <b>' + kc(odpoved.cena) + '</b> QR kódem výše – zpráva pro příjemce i variabilní symbol obsahují číslo objednávky. Po potvrzení platby vám e-mailem pošleme doklad/potvrzení a jednorázový kupón na 50 Kč na další nákup (platnost 3 měsíce).';
    }).catch(function (chyba) {
      stav.textContent = (chyba && chyba.message && chyba.message !== 'odeslání selhalo') ? chyba.message : 'Objednávku se nepodařilo odeslat. Napište nám prosím na doprava@partners-taxi.cz nebo zavolejte na 774 419 608.';
    });
  });
  function otevriLightbox(galerie) { if (!galerie) return; var nahledy = galerie.querySelectorAll('[data-galerie-nahled]'); var snimky = Array.prototype.slice.call(nahledy).map(function (b) { return { src: b.getAttribute('data-src'), popis: b.getAttribute('data-popis') || '' }; }); if (!snimky.length) { var f = galerie.querySelector('[data-galerie-foto]'); snimky = [{ src: f.src, popis: f.alt || '' }]; } var aktivni = galerie.querySelector('[data-galerie-nahled].aktivni'); var index = aktivni ? Array.prototype.indexOf.call(nahledy, aktivni) : 0; if (index < 0) index = 0; var box = document.getElementById('eshopLightbox'); if (!box) { box = document.createElement('div'); box.id = 'eshopLightbox'; box.innerHTML = '<button type="button" id="eshopLightboxZavrit" aria-label="Zavřít">×</button><button type="button" id="eshopLightboxPredchozi" class="eshopLightboxBtn" aria-label="Předchozí obrázek">‹</button><img id="eshopLightboxFoto" alt=""><button type="button" id="eshopLightboxDalsi" class="eshopLightboxBtn" aria-label="Další obrázek">›</button><div id="eshopLightboxPopis"></div>'; document.body.appendChild(box); } function zobraz() { var foto = document.getElementById('eshopLightboxFoto'); foto.src = snimky[index].src; foto.alt = snimky[index].popis; document.getElementById('eshopLightboxPopis').textContent = snimky[index].popis + ' (' + (index + 1) + ' / ' + snimky.length + ')'; } function zavri() { box.classList.remove('otevreno'); document.removeEventListener('keydown', klavesy); } function klavesy(e) { if (e.key === 'Escape') zavri(); if (e.key === 'ArrowRight') { index = (index + 1) % snimky.length; zobraz(); } if (e.key === 'ArrowLeft') { index = (index - 1 + snimky.length) % snimky.length; zobraz(); } } document.getElementById('eshopLightboxZavrit').onclick = zavri; document.getElementById('eshopLightboxDalsi').onclick = function () { index = (index + 1) % snimky.length; zobraz(); }; document.getElementById('eshopLightboxPredchozi').onclick = function () { index = (index - 1 + snimky.length) % snimky.length; zobraz(); }; box.onclick = function (e) { if (e.target === box) zavri(); }; document.addEventListener('keydown', klavesy); box.classList.add('otevreno'); zobraz(); } function pridejZalozku() {
    var tlacitka = Array.prototype.slice.call(document.querySelectorAll('button, a'));
    var kontakt = tlacitka.filter(function (el) { var t = el.textContent.trim(); return t === 'Kontakt' || t === 'Kdo jsme'; });
    var vlozeno = false;
    kontakt.forEach(function (el) {
      if (!el.parentNode || el.parentNode.querySelector('[data-eshop-zalozka]')) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'E-shop';
      b.className = el.className;
      b.setAttribute('data-eshop-zalozka', '1');
      var hlavicka = el.closest ? (el.closest('header') || (el.closest('nav') ? el.closest('nav').parentNode : null)) : null; if (hlavicka && window.innerWidth < 700) { hlavicka.querySelectorAll('a[href^="tel:"]').forEach(function (tel) { tel.style.whiteSpace = 'nowrap'; tel.style.paddingLeft = '10px'; tel.style.paddingRight = '10px'; tel.style.fontSize = '0'; tel.style.minWidth = '0'; }); } b.style.whiteSpace = 'nowrap'; b.style.flex = '0 0 auto'; b.style.paddingLeft = '8px'; b.style.paddingRight = '8px'; el.style.whiteSpace = 'nowrap'; el.style.paddingLeft = '8px'; el.style.paddingRight = '8px'; b.addEventListener('click', function () { if (location.hash !== '#eshop') { location.hash = 'eshop'; } else { otevri(); } });
      el.parentNode.insertBefore(b, el);
      if (el.closest && el.closest('header')) vlozeno = true;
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
