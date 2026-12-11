/* Sunrise 12 Smart — Resilient 100% Offline Service Worker for iPhone & iPad Safari */
const CACHE_NAME = "sunrise12-smart-ios-v4";
const CORE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/mamosta-abdulqadir.png",
  "./assets/ios/apple-touch-icon-152.png",
  "./assets/ios/apple-touch-icon-167.png",
  "./assets/ios/apple-touch-icon-180.png",
  "./assets/ios/icon-192.png",
  "./assets/ios/icon-512.png",
  "./css/styles.css",
  "./js/app.js",
  "./js/data-exam.js",
  "./js/data-facts.js",
  "./js/data-grammar.js",
  "./js/data-sounds.js",
  "./js/data-traps-passages.js",
  "./js/data-treasure.js",
  "./js/data-units.js",
  "./js/grammar-infographics.js",
  "./js/tv-remote.js"
];
const MEDIA_URLS = [
  "./assets/book/char_azad.jpg",
  "./assets/book/char_azad_stella.jpg",
  "./assets/book/char_azad_talk.jpg",
  "./assets/book/char_carla.jpg",
  "./assets/book/char_dave.jpg",
  "./assets/book/char_emma_lee.jpg",
  "./assets/book/char_host.jpg",
  "./assets/book/char_joseph.jpg",
  "./assets/book/char_kate.jpg",
  "./assets/book/char_kate_skype.jpg",
  "./assets/book/char_layla.jpg",
  "./assets/book/char_layla_steve.jpg",
  "./assets/book/char_maria.jpg",
  "./assets/book/char_neelam.jpg",
  "./assets/book/char_new_frontiers.jpg",
  "./assets/book/char_rosa.jpg",
  "./assets/book/char_sally.jpg",
  "./assets/book/char_stella.jpg",
  "./assets/book/char_steve_hall.jpg",
  "./assets/book/char_steve_wright.jpg",
  "./assets/book/char_tara_emma.jpg",
  "./assets/book/place_airport_checkin.jpg",
  "./assets/book/place_airport_items.jpg",
  "./assets/book/place_central_park.jpg",
  "./assets/book/place_citadel.jpg",
  "./assets/book/place_citadel_hd.jpg",
  "./assets/book/place_esb_night.jpg",
  "./assets/book/place_ferry.jpg",
  "./assets/book/place_fibre_optics.jpg",
  "./assets/book/place_guatemala_market.jpg",
  "./assets/book/place_hydroponics.jpg",
  "./assets/book/place_india_farm.jpg",
  "./assets/book/place_internet_globe.jpg",
  "./assets/book/place_khufu.jpg",
  "./assets/book/place_khufu_hd.jpg",
  "./assets/book/place_namibia_land.jpg",
  "./assets/book/place_office_it.jpg",
  "./assets/book/place_statue_hd.jpg",
  "./assets/book/place_statue_liberty.jpg",
  "./assets/book/place_stonehenge.jpg",
  "./assets/book/place_stonehenge_hd.jpg",
  "./assets/book/place_study_desk.jpg",
  "./assets/book/ti_author.jpg",
  "./assets/book/ti_ep1_inn.jpg",
  "./assets/book/ti_ep1_pew.jpg",
  "./assets/book/ti_ep2_chest.jpg",
  "./assets/book/ti_ep2_hall.jpg",
  "./assets/book/ti_ep2_map.jpg",
  "./assets/book/ti_ep3_ship.jpg",
  "./assets/book/ti_ep3_silver.jpg",
  "./assets/book/ti_ep4_barrel.jpg",
  "./assets/book/ti_ep4_deck.jpg",
  "./assets/book/ti_ep5_boats.jpg",
  "./assets/book/ti_ep5_tom.jpg",
  "./assets/book/ti_ep6_battle.jpg",
  "./assets/book/ti_ep6_stockade.jpg",
  "./assets/book/ti_ep7_boat_night.jpg",
  "./assets/book/ti_ep7_hands.jpg"
];
const PRECACHE_URLS = [...CORE_URLS, ...MEDIA_URLS];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_URLS);
      // Cache all 58 book photos in small parallel batches so mobile Safari never times out
      for (let i = 0; i < MEDIA_URLS.length; i += 8) {
        const chunk = MEDIA_URLS.slice(i, i + 8);
        await Promise.allSettled(chunk.map((u) => cache.add(u)));
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
