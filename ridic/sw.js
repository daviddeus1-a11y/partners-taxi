// Service worker PWA „Řidič Partners Taxi“.
// Cachuje jen vlastní statické soubory aplikace. Data z Firebase se nikdy necachují.
var CACHE_NAME = "ridic-partners-taxi-v11-20261225-sms-bez-zaseknuti";
var APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE_NAME ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var url = new URL(event.request.url);
  // Firebase (auth + databáze) a cokoli mimo vlastní origin: vždy síť, žádná cache.
  if (event.request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }
  if(event.request.mode==="navigate"||url.pathname.endsWith("/ridic/")||url.pathname.endsWith("index.html")){event.respondWith(fetch(event.request).then(function(response){var copy=response.clone();caches.open(CACHE_NAME).then(function(cache){cache.put(event.request,copy);});return response;}).catch(function(){return caches.match(event.request);}));return;}event.respondWith(
    caches.match(event.request).then(function (cached) {
      var network = fetch(event.request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function () { return cached; });
      // Stale-while-revalidate: rychlé načtení z cache, aktualizace na pozadí.
      return cached || network;
    })
  );
});
