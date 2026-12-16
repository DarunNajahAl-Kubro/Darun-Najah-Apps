// GANTI SEMUA VERSI FILE SEBELUM DI UP
const NAMA_CACHE = "darun-najah-v4.3.1";

// Daftar seluruh file inti dan bacaan yang wajib tersimpan offline
const DAFTAR_ASET = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./logo.png",
  "./bacaan/istighosah.html",
  "./bacaan/tahlil.html",
  "./bacaan/wirid.html",
  "./quran/yasin.html",
  "./quran/ar-rahman.html",
  "./quran/al-waqiah.html",
  "./quran/al-kahfi.html",
  "./quran/al-mulk.html",
  "./pidato/indo.html",
  "./pidato/arab.html",
  "./pidato/inggris.html",
  "./pidato/jawa.html",
  "./bilal/jumat.html",
  "./bilal/idul-adha.html",
  "./bilal/idul-fitri.html",
  './maulid/ad-diba.html',
  './maulid/diba01.html',
  './maulid/diba02.html',
  './maulid/diba03.html',
  './maulid/diba04.html',
  './maulid/diba05.html',
  './maulid/diba06.html',
  './maulid/diba07.html',
  './maulid/diba08.html',
  './maulid/diba09.html',
  './maulid/diba10.html',
  './maulid/diba11.html',
  './maulid/diba12.html',
  './maulid/diba13.html',
  './maulid/diba14.html',
  './maulid/diba15.html',
  './maulid/diba16.html',
  './maulid/diba17.html',
  './maulid/diba18.html',
  './maulid/diba19.html',
  './maulid/diba20.html',
  './maulid/diba21.html',
  './maulid/diba22.html',
  './maulid/diba23.html',
  './maulid/diba24.html',
  './maulid/diba25.html',
  './maulid/diba26.html',
  './maulid/diba27.html',
  './maulid/diba28.html',
  './maulid/diba29.html'
];

// 1. Tahap Install: Simpan semua daftar aset ke memori HP
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(NAMA_CACHE).then((cache) => {
      // Menggunakan Promise.allSettled agar jika 1 file belum ada, file lain tetap tersimpan
      return Promise.allSettled(
        DAFTAR_ASET.map((url) =>
          cache.add(new Request(url, { cache: "reload" }))
        )
      );
    })
  );
  self.skipWaiting();
});

// 2. Tahap Activate: Hapus cache versi lama jika nanti ada update aplikasi
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((daftarNamaCache) => {
      return Promise.all(
        daftarNamaCache.map((nama) => {
          if (nama !== NAMA_CACHE) {
            return caches.delete(nama);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 3. Tahap Fetch: Ambil dari cache dulu (Offline-First), kalau belum ada baru ambil dari internet
self.addEventListener("fetch", (event) => {
  if (!event.request.url.startsWith(self.location.origin)) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((responCache) => {
      if (responCache) {
        return responCache;
      }
      return fetch(event.request).then((responInternet) => {
        // Simpan otomatis file baru yang dikunjungi (misal foto galeri) ke cache
        if (event.request.method === "GET" && responInternet.status === 200) {
          const salinanRespon = responInternet.clone();
          caches.open(NAMA_CACHE).then((cache) => {
            cache.put(event.request, salinanRespon);
          });
        }
        return responInternet;
      });
    })
  );
});