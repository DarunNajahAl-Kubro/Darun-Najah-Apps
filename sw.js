// GANTI SEMUA VERSI FILE SEBELUM DI UP
const NAMA_CACHE = "darun-najah-v3.2.6";

// Daftar seluruh file inti dan bacaan yang wajib tersimpan offline
const DAFTAR_ASET = [
  "./",
  "./index.html",
  "./style.css?v3.2.6",
  "./script.js?v3.2.6",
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
  "./maulid/ad-diba.html",
  "./pidato/indo.html",
  "./pidato/arab.html",
  "./pidato/inggris.html",
  "./pidato/jawa.html",
  "./bilal/jumat.html",
  "./bilal/idul-adha.html",
  "./bilal/idul-fitri.html"
];

// 1. Tahap Install: Simpan semua daftar aset ke memori HP
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(NAMA_CACHE).then((cache) => {
      // Menggunakan Promise.allSettled agar jika 1 file belum ada, file lain tetap tersimpan
      return Promise.allSettled(
        DAFTAR_ASET.map((url) => cache.add(url))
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
