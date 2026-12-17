// Ganti APP Version sebelum UP
const APP_VERSION = "4.3.3";
const elversi = document.getElementById("versi-app");
if (elversi) elversi.textContent = `Apps Version : ${APP_VERSION}`;

// ==========================================
// 1. PENGATURAN MODE GELAP (SINKRON BERANDA & HALAMAN BACAAN)
// ==========================================
const tombolTema = document.getElementById("TombolTema");
const teksTema = document.getElementById("teksTema");

function perbaruiLabelTema(sedangGelap) {
  const ikonTema = document.getElementById("ikonTema");
  if (ikonTema) {
    ikonTema.innerHTML = sedangGelap
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }

  if (teksTema) {
    teksTema.textContent = sedangGelap ? "Mode Terang" : "Mode Gelap";
  } else if (tombolTema) {
    tombolTema.textContent = sedangGelap ? "Mode Terang" : "Mode Gelap";
  }
}

if (localStorage.getItem("temaDarunNajah") === "gelap") {
  document.body.classList.add("gelap");
  perbaruiLabelTema(true);
}

if (tombolTema) {
  tombolTema.addEventListener("click", () => {
    document.body.classList.toggle("gelap");
    const sedangGelap = document.body.classList.contains("gelap");
    perbaruiLabelTema(sedangGelap);
    localStorage.setItem("temaDarunNajah", sedangGelap ? "gelap" : "terang");
  });
}

// ==========================================
// 2. NAVIGASI SUB-LAYAR DI BERANDA (SUPPORT TOMBOL BACK HP)
// ==========================================
const daftarLayar = [
  "home-screen",
  "submenu-screen",
  "profil-screen",
  "galeri-screen",
  "pendaftaran-screen"
];

function tampilkanLayar(idLayar) {
  daftarLayar.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });

  const target = document.getElementById(idLayar);
  if (target) {
    target.style.display = "block";
    window.scrollTo(0, 0);
  }
}

function bukaLayar(idLayar) {
  if (idLayar === "home-screen") {
    // Jika sedang di sub-layar, mundurkan riwayat browser agar sinkron dengan tombol Back HP
    if (history.state && history.state.layar) {
      history.back();
    } else {
      tampilkanLayar("home-screen");
    }
    return;
  }

  tampilkanLayar(idLayar);
  // Simpan status layar ke riwayat browser HP
  history.pushState({ layar: idLayar }, "", `#${idLayar}`);
}

// Tangkap tombol Back / gestur kembali bawaan HP
window.addEventListener("popstate", (event) => {
  const layarTujuan = event.state && event.state.layar ? event.state.layar : "home-screen";
  tampilkanLayar(layarTujuan);
});

// Bersihkan hash sisa saat halaman pertama kali dimuat ulang
window.addEventListener("DOMContentLoaded", () => {
  const hashAwal = window.location.hash.replace("#", "");
  if (["profil-screen", "galeri-screen", "pendaftaran-screen"].includes(hashAwal)) {
    tampilkanLayar(hashAwal);
  } else if (hashAwal) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    tampilkanLayar("home-screen");
  }
});


// ==========================================
// 3. KATALOG FILE HTML SESUAI FOLDER GITHUB
// ==========================================
const katalogAmalan = [
  // Folder bacaan/
  { judul: "Istighosah", sub: "Bacaan Istighosah Ma'had Darun Najah", url: "bacaan/istighosah.html", kategori: "wirid", kataKunci: "istighosah doa" },
  { judul: "Tahlil", sub: "Bacaan Tahlil Lengkap Ma'had Darun Najah", url: "bacaan/tahlil.html", kategori: "wirid", kataKunci: "tahlil arwah" },
  { judul: "Wirid Setelah Sholat", sub: "Dzikir Dan Do'a Sholat Fardhu", url: "bacaan/wirid.html", kategori: "wirid", kataKunci: "wirid dzikir sholat fardhu" },

  // Folder quran/ (Amalan Jum'at Pagi)
  { judul: "Surah Yasin", sub: "Amalan Jum'at Pagi PP Darun Najah", url: "quran/yasin.html", kategori: "jumat", kataKunci: "yasin jumat" },
  { judul: "Surah Ar-Rahman", sub: "Amalan Jum'at Pagi PP Darun Najah", url: "quran/ar-rahman.html", kategori: "jumat", kataKunci: "ar rahman jumat" },
  { judul: "Surah Al-Waqi'ah", sub: "Amalan Jum'at Pagi PP Darun Najah", url: "quran/al-waqiah.html", kategori: "jumat", kataKunci: "al waqiah jumat" },
  { judul: "Surah Al-Kahfi", sub: "Amalan Jum'at Pagi PP Darun Najah", url: "quran/al-kahfi.html", kategori: "jumat", kataKunci: "al kahfi jumat" },
  { judul: "Surah Al-Mulk", sub: "Amalan Jum'at Pagi PP Darun Najah", url: "quran/al-mulk.html", kategori: "jumat", kataKunci: "al mulk tabarak jumat" },

  // Folder maulid/
  { judul: "Maulid Ad-Diba'i", sub: "Kumpulan Teks Maulid", url: "maulid/ad-diba.html", kategori: "maulid", kataKunci: "maulid diba dibai shalawat" },

  // Folder pidato/
  { judul: "Pembukaan Pidato Bahasa Indonesia", sub: "Kumpulan Mukadimah Khitobah", url: "pidato/indo.html", kategori: "pidato", kataKunci: "pidato mukadimah indonesia" },
  { judul: "Pembukaan Pidato Bahasa Arab", sub: "Kumpulan Mukadimah Khitobah", url: "pidato/arab.html", kategori: "pidato", kataKunci: "pidato mukadimah arab" },
  { judul: "Pembukaan Pidato Bahasa Inggris", sub: "Kumpulan Mukadimah Khitobah", url: "pidato/inggris.html", kategori: "pidato", kataKunci: "pidato mukadimah inggris english" },
  { judul: "Pembukaan Pidato Bahasa Jawa", sub: "Kumpulan Mukadimah Khitobah", url: "pidato/jawa.html", kategori: "pidato", kataKunci: "pidato mukadimah jawa" },

  // Folder bilal/
  { judul: "Bilal Jum'at", sub: "Panduan Bilal Sholat Jum'at", url: "bilal/jumat.html", kategori: "bilal", kataKunci: "bilal jumat" },
  { judul: "Bilal Idul Adha", sub: "Panduan Bilal Sholat Idul Adha", url: "bilal/idul-adha.html", kategori: "bilal", kataKunci: "bilal idul adha iddain" },
  { judul: "Bilal Idul Fitri", sub: "Panduan Bilal Sholat Idul Fitri", url: "bilal/idul-fitri.html", kategori: "bilal", kataKunci: "bilal idul fitri iddain" }
];

function bukaSubMenu(jenis) {
  bukaLayar("submenu-screen");
  const judulEl = document.getElementById("judul-submenu");
  const deskEl = document.getElementById("desk-submenu");
  const listEl = document.getElementById("list-submenu");

  if (jenis === "jumat") {
    judulEl.textContent = "Amalan Jum'at Pagi";
    deskEl.textContent = "Surat-surat pilihan amalan Jum'at pagi PP Darun Najah:";
  } else if (jenis === "pidato") {
    judulEl.textContent = "Pembukaan Pidato";
    deskEl.textContent = "Pilih bahasa mukadimah pidato:";
  } else if (jenis === "bilal") {
    judulEl.textContent = "Panduan Teks Bilal";
    deskEl.textContent = "Bilal sholat Jum'at dan dua hari raya ('Idaini):";
  }

  const daftarFilter = katalogAmalan.filter((item) => item.kategori === jenis);
  listEl.innerHTML = daftarFilter
    .map(
      (item) => `
      <li>
        <a href="${item.url}">
          <strong>${item.judul}</strong>
          <span>${item.sub}</span>
        </a>
      </li>`
    )
    .join("");
}

// ==========================================
// 4. PENCARIAN CEPAT AMALAN DI BERANDA
// ==========================================
const kolomCari = document.getElementById("kolomCari");
const hasilCariBox = document.getElementById("hasilCariBox");
const daftarHasilCari = document.getElementById("daftarHasilCari");
const pesanKosong = document.getElementById("pesanKosong");

if (kolomCari && hasilCariBox) {
  kolomCari.addEventListener("input", () => {
    const query = kolomCari.value.toLowerCase().trim();

    if (!query) {
      hasilCariBox.hidden = true;
      return;
    }

    hasilCariBox.hidden = false;
    const cocok = katalogAmalan.filter(
      (item) =>
        item.judul.toLowerCase().includes(query) ||
        item.sub.toLowerCase().includes(query) ||
        item.kataKunci.includes(query)
    );

    if (cocok.length > 0) {
      daftarHasilCari.innerHTML = cocok
        .map(
          (item) => `
          <li>
            <a href="${item.url}">
              <strong>${item.judul}</strong>
              <span>${item.sub}</span>
            </a>
          </li>`
        )
        .join("");
      if (pesanKosong) pesanKosong.hidden = true;
    } else {
      daftarHasilCari.innerHTML = "";
      if (pesanKosong) pesanKosong.hidden = false;
    }
  });
}

// ==========================================
// 5. TANGGAL & JADWAL SHOLAT KUBAH HEADER
// ==========================================
function ambilTanggalHijriah(tanggal) {
  const bulanHijriah = [
    "Muharram",
    "Safar",
    "Rabiul Awal",
    "Rabiul Akhir",
    "Jumadil Awal",
    "Jumadil Akhir",
    "Rajab",
    "Sya'ban",
    "Ramadhan",
    "Syawal",
    "Dzulkaidah",
    "Dzulhijjah"
  ];

  try {
    const bagian = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "numeric",
      year: "numeric"
    }).formatToParts(tanggal);

    const hari = bagian.find((b) => b.type === "day")?.value;
    const indeksBulan = parseInt(bagian.find((b) => b.type === "month")?.value, 10) - 1;
    const tahun = bagian.find((b) => b.type === "year")?.value;

    if (hari && bulanHijriah[indeksBulan] && tahun) {
      return `${hari} ${bulanHijriah[indeksBulan]} ${tahun} H`;
    }
  } catch (e) {}

  return "1448 H";
}

const KOORDINAT_PONDOK = {
  lintang: -7.827449,
  bujur: 111.972897,
  zonaWaktu: 7
};

let tanggalJadwalTerakhir = "";
let cacheJadwalHariIni = [];

function hitungJadwalSholatKediri(tanggal) {
  const rad = Math.PI / 180;
  const deg = 180 / Math.PI;
  
  let tahun = tanggal.getFullYear();
  let bulan = tanggal.getMonth() + 1;
  const hari = tanggal.getDate();

  if (bulan <= 2) {
    tahun -= 1;
    bulan += 12;
  }
  const a = Math.floor(tahun / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (tahun + 4716)) + Math.floor(30.6001 * (bulan + 1)) + hari + b - 1524.5;

  const d = jd - 2451545.0;
  const g = (((357.529 + 0.98560028 * d) % 360) + 360) % 360;
  const q = (((280.459 + 0.98564736 * d) % 360) + 360) % 360;
  const l = (((q + 1.915 * Math.sin(g * rad) + 0.020 * Math.sin(2 * g * rad)) % 360) + 360) % 360;
  const e = 23.439 - 0.00000036 * d;

  const ra = (Math.atan2(Math.cos(e * rad) * Math.sin(l * rad), Math.cos(l * rad)) * deg) / 15;
  const deklinasi = Math.asin(Math.sin(e * rad) * Math.sin(l * rad)) * deg;

  let eqt = (q / 15) - (((ra % 24) + 24) % 24);
  if (eqt > 12) eqt -= 24;
  if (eqt < -12) eqt += 24;

  const dzuhurDesimal = 12 + KOORDINAT_PONDOK.zonaWaktu - (KOORDINAT_PONDOK.bujur / 15) - eqt;

  function selisihSudut(sudut) {
    const cosH =
      (Math.sin(sudut * rad) - Math.sin(KOORDINAT_PONDOK.lintang * rad) * Math.sin(deklinasi * rad)) /
      (Math.cos(KOORDINAT_PONDOK.lintang * rad) * Math.cos(deklinasi * rad));
    return (Math.acos(Math.min(1, Math.max(-1, cosH))) * deg) / 15;
  }

  const bedaLintang = Math.abs(KOORDINAT_PONDOK.lintang - deklinasi);
  const sudutAshar = Math.atan(1 / (1 + Math.tan(bedaLintang * rad))) * deg;

  const waktuDesimal = [
    { nama: "Subuh", nilai: dzuhurDesimal - selisihSudut(-20) },
    { nama: "Dzuhur", nilai: dzuhurDesimal },
    { nama: "Ashar", nilai: dzuhurDesimal + selisihSudut(sudutAshar) },
    { nama: "Maghrib", nilai: dzuhurDesimal + selisihSudut(-0.833) },
    { nama: "Isya", nilai: dzuhurDesimal + selisihSudut(-18) }
  ];

  return waktuDesimal.map((item) => {
    const totalMenit = Math.round(item.nilai * 60);
    return {
      nama: item.nama,
      jam: Math.floor(totalMenit / 60) % 24,
      menit: totalMenit % 60
    };
  });
}

function perbaruiTanggalDanSholat() {
  const elTanggal = document.getElementById("tanggal-lengkap");
  const elSholat = document.getElementById("sholat-berikutnya");
  const elCountdown = document.getElementById("hitung-mundur");
  if (!elTanggal || !elSholat || !elCountdown) return;

  const sekarang = new Date();
  const tglMasehi = sekarang.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const tglHijriah = ambilTanggalHijriah(sekarang);
  elTanggal.textContent = `${tglMasehi} / ${tglHijriah}`;

  const kunciHari = `${sekarang.getFullYear()}-${sekarang.getMonth()}-${sekarang.getDate()}`;
  if (kunciHari !== tanggalJadwalTerakhir) {
    cacheJadwalHariIni = hitungJadwalSholatKediri(sekarang);
    tanggalJadwalTerakhir = kunciHari;
  }

  const jadwalKediri = cacheJadwalHariIni;

  let berikutnya = null;
  let targetWaktu = null;

  for (let item of jadwalKediri) {
    const kandidat = new Date(sekarang);
    kandidat.setHours(item.jam, item.menit, 0, 0);
    if (kandidat > sekarang) {
      berikutnya = item;
      targetWaktu = kandidat;
      break;
    }
  }

  if (!berikutnya) {
    berikutnya = jadwalKediri[0];
    targetWaktu = new Date(sekarang);
    targetWaktu.setDate(targetWaktu.getDate() + 1);
    targetWaktu.setHours(berikutnya.jam, berikutnya.menit, 0, 0);
  }

  const jamStr = String(berikutnya.jam).padStart(2, "0");
  const menitStr = String(berikutnya.menit).padStart(2, "0");
  elSholat.innerHTML = `${berikutnya.nama} ${jamStr}:${menitStr} <small>WIB</small>`;

  const selisih = Math.max(0, Math.floor((targetWaktu - sekarang) / 1000));
  const j = String(Math.floor(selisih / 3600)).padStart(2, "0");
  const m = String(Math.floor((selisih % 3600) / 60)).padStart(2, "0");
  const d = String(selisih % 60).padStart(2, "0");
  elCountdown.textContent = `- ${j} : ${m} : ${d}`;
}

perbaruiTanggalDanSholat();
setInterval(perbaruiTanggalDanSholat, 1000);

// ==========================================
// 6. FORM PENDAFTARAN -> SIAP HUBUNG KE APLIKASI DATA PONDOK
// ==========================================
async function kirimDataPendaftaran(event) {
  event.preventDefault();

  const tombolSubmit = event.target.querySelector('button[type="submit"]');
  const teksAsliTombol = tombolSubmit.textContent;
  tombolSubmit.disabled = true;
  tombolSubmit.textContent = "Mengirim data ke pondok...";

  const dataCalonSantri = {
    id_registrasi: "PSB-" + Date.now(),
    waktu_daftar: new Date().toISOString(),
    nama: document.getElementById("psb-nama").value.trim(),
    nik: document.getElementById("psb-nik").value.trim(),
    jenis_kelamin: document.getElementById("psb-jk").value,
    tanggal_lahir: document.getElementById("psb-tgl").value,
    asal_sekolah: document.getElementById("psb-sekolah").value.trim(),
    alamat: document.getElementById("psb-alamat").value.trim(),
    program: document.getElementById("psb-program").value,
    nama_wali: document.getElementById("psb-wali").value.trim(),
    no_wa_wali: document.getElementById("psb-wa").value.trim(),
    status_verifikasi: "Menunggu Verifikasi"
  };

  // 1. Simpan cadangan lokal di HP pendaftar
  const antrean = JSON.parse(localStorage.getItem("database_calon_santri") || "[]");
  antrean.push(dataCalonSantri);
  localStorage.setItem("database_calon_santri", JSON.stringify(antrean));

  // 2. Kirim ke Firebase Firestore koleksi 'calon_santri'
  let tersimpanDiServer = false;
  try {
    if (typeof db !== "undefined") {
      await db.collection("calon_santri").doc(dataCalonSantri.id_registrasi).set(dataCalonSantri);
      tersimpanDiServer = true;
    }
  } catch (error) {
    console.error("Gagal kirim ke Firestore:", error);
    alert("Error Firebase: " + error.message);
  }

  const nomorAdmin = "6287712151351";
  const pesanWA = `Assalamu'alaikum Admin PSB *PP Darun Najah Al-Kubro*,
Saya telah mengisi formulir pendaftaran online:

*ID Reg:* ${dataCalonSantri.id_registrasi}
*Nama:* ${dataCalonSantri.nama}
*NIK/NISN:* ${dataCalonSantri.nik}
*JK / Tgl Lahir:* ${dataCalonSantri.jenis_kelamin}, ${dataCalonSantri.tanggal_lahir}
*Asal Sekolah:* ${dataCalonSantri.asal_sekolah}
*Alamat:* ${dataCalonSantri.alamat}
*Program:* ${dataCalonSantri.program}
*Wali:* ${dataCalonSantri.nama_wali} (${dataCalonSantri.no_wa_wali})

Mohon informasi proses pemberkasan selanjutnya.`;

  tombolSubmit.disabled = false;
  tombolSubmit.textContent = teksAsliTombol;

  if (tersimpanDiServer) {
    alert("Alhamdulillah, data pendaftaran berhasil masuk ke sistem pondok! Anda akan diarahkan ke WhatsApp panitia.");
  } else {
    alert("Data tercatat! Silakan lanjutkan kirim konfirmasi melalui WhatsApp panitia.");
  }

  window.open(`https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesanWA)}`, "_blank");
  document.getElementById("form-psb").reset();
}

// ==========================================
// 7. PENGATUR UKURAN HURUF ARAB (UNTUK SEMUA HALAMAN BACAAN)
// ==========================================
const tombolPerkecil = document.getElementById("perkecilFont");
const tombolPerbesar = document.getElementById("perbesarFont");
const semuaTeksArab = document.querySelectorAll(".teks-arab");
const semuaTeksArab1 = document.querySelectorAll(".teks-arab1");

let ukuranArab = parseFloat(localStorage.getItem("ukuranArabDarunNajah")) || 1.75;
let ukuranArab1 = parseFloat(localStorage.getItem("ukuranArabDarunNajah1")) || 1.75;

function terapkanUkuranArab() {
  semuaTeksArab.forEach((elemen) => {
    elemen.style.fontSize = `${ukuranArab}rem`;
  });
}

function terapkanUkuranArab1() {
  semuaTeksArab1.forEach((elemen) => {
    elemen.style.fontSize = `${ukuranArab1}rem`;
  });
}

if (semuaTeksArab.length > 0) terapkanUkuranArab();
if (semuaTeksArab1.length > 0) terapkanUkuranArab1();

if (tombolPerkecil) {
  tombolPerkecil.addEventListener("click", () => {
    if (semuaTeksArab.length > 0 && ukuranArab > 1.35) {
      ukuranArab = +(ukuranArab - 0.15).toFixed(2);
      terapkanUkuranArab();
      localStorage.setItem("ukuranArabDarunNajah", ukuranArab);
    }
    if (semuaTeksArab1.length > 0 && ukuranArab1 > 1.35) {
      ukuranArab1 = +(ukuranArab1 - 0.15).toFixed(2);
      terapkanUkuranArab1();
      localStorage.setItem("ukuranArabDarunNajah1", ukuranArab1);
    }
  });
}

if (tombolPerbesar) {
  tombolPerbesar.addEventListener("click", () => {
    if (semuaTeksArab.length > 0 && ukuranArab < 2.8) {
      ukuranArab = +(ukuranArab + 0.15).toFixed(2);
      terapkanUkuranArab();
      localStorage.setItem("ukuranArabDarunNajah", ukuranArab);
    }
    if (semuaTeksArab1.length > 0 && ukuranArab1 < 2.8) {
      ukuranArab1 = +(ukuranArab1 + 0.15).toFixed(2);
      terapkanUkuranArab1();
      localStorage.setItem("ukuranArabDarunNajah1", ukuranArab1);
    }
  });
}

// 7B Tombol Sembunyikan Latin & Tasbih Digital
const wadahAlatBaca = document.querySelector(".alat-baca");
const adaKontenBacaan = 
  semuaTeksArab.length > 0 || semuaTeksArab1.length > 0;

if (wadahAlatBaca && adaKontenBacaan) {
  const tombolTerjemah = document.createElement("button");
  tombolTerjemah.type = "button";

  function perbaruiStatusTerjemah(sembunyi) {
    document.body.classList.toggle("sembunyi-terjemah", sembunyi);
    tombolTerjemah.textContent = sembunyi ? "Tampilkan Arti" : "Arab Saja";
    tombolTerjemah.classList.toggle("aktif-toggle", sembunyi);
  }

  const statusAwalSembunyi =
    localStorage.getItem("sembunyiTerjemahDarunNajah") === "ya";
  perbaruiStatusTerjemah(statusAwalSembunyi);

  tombolTerjemah.addEventListener("click", () => {
    const sembunyiSekarang = !document.body.classList.contains("sembunyi-terjemah");
    perbaruiStatusTerjemah(sembunyiSekarang);
    localStorage.setItem(
      "sembunyiTerjemahDarunNajah",
      sembunyiSekarang ? "ya" : "tidak"
    );
  });

  wadahAlatBaca.appendChild(tombolTerjemah);
}

if (adaKontenBacaan) {
  let hitunganTasbih =
    parseInt(localStorage.getItem("hitunganTasbihDarunNajah"), 10) || 0;

  const simpanTarget = localStorage.getItem("targetTasbihDarunNajah");
  let targetTasbih = simpanTarget !== null ? parseInt(simpanTarget, 10) : 100;
  
  const fabTasbih = document.createElement("button");
  fabTasbih.type = "button";
  fabTasbih.className = "tasbih-fab";
  fabTasbih.innerHTML = `📿 Tasbih (<span id="fab-angka">${hitunganTasbih}</span>)`;

  const panelTasbih = document.createElement("div");
  panelTasbih.className = "tasbih-panel";
  panelTasbih.hidden = true;
  panelTasbih.innerHTML = `
    <div class="tasbih-header">
      <span>Tasbih Digital</span>
      <button type="button" class="tasbih-tutup" id="tutupTasbih" title="Perkecil">✕</button>
    </div>
    <button type="button" class="tasbih-layar-tombol" id="btnTambahTasbih">
      <span class="tasbih-angka" id="layarAngkaTasbih">${hitunganTasbih}</span>
      <span class="tasbih-target" id="layarTargetTasbih">${targetTasbih === 0 ? "Target: Bebas" : "Target: " + hitunganTasbih + " / " + targetTasbih}</span>
      <span class="tasbih-hint">Ketuk angka untuk +1</span>
    </button>
    <div class="tasbih-footer">
      <button type="button" id="btnGantiTarget">Target: ${targetTasbih === 0 ? "∞" : targetTasbih}</button>
      <button type="button" id="btnResetTasbih">Reset</button>
    </div>
  `;

  document.body.appendChild(fabTasbih);
  document.body.appendChild(panelTasbih);

  const fabAngka = document.getElementById("fab-angka");
  const layarAngka = document.getElementById("layarAngkaTasbih");
  const layarTarget = document.getElementById("layarTargetTasbih");
  const btnGantiTarget = document.getElementById("btnGantiTarget");

  function simpanDanRenderTasbih() {
    fabAngka.textContent = hitunganTasbih;
    layarAngka.textContent = hitunganTasbih;
    layarTarget.textContent =
      targetTasbih === 0
        ? "Target: Bebas"
        : `Target: ${hitunganTasbih} / ${targetTasbih}`;
    btnGantiTarget.textContent = `Target: ${targetTasbih === 0 ? "∞" : targetTasbih}`;
    localStorage.setItem("hitunganTasbihDarunNajah", hitunganTasbih);
    localStorage.setItem("targetTasbihDarunNajah", targetTasbih);
  }

  fabTasbih.addEventListener("click", () => {
    fabTasbih.hidden = true;
    panelTasbih.hidden = false;
  });

  document.getElementById("tutupTasbih").addEventListener("click", () => {
    panelTasbih.hidden = true;
    fabTasbih.hidden = false;
  });

  document.getElementById("btnTambahTasbih").addEventListener("click", () => {
    hitunganTasbih += 1;
    simpanDanRenderTasbih();

    if (navigator.vibrate) {
      if (targetTasbih > 0 && hitunganTasbih === targetTasbih) {
        navigator.vibrate([70, 50, 70]);
      } else {
        navigator.vibrate(25);
      }
    }
  });

  btnGantiTarget.addEventListener("click", () => {
    if (targetTasbih === 33) targetTasbih = 100;
    else if (targetTasbih === 100) targetTasbih = 0;
    else targetTasbih = 33;
    simpanDanRenderTasbih();
  });

  document.getElementById("btnResetTasbih").addEventListener("click", () => {
    if (hitunganTasbih === 0) return;
    hitunganTasbih = 0;
    simpanDanRenderTasbih();
  });
}



// ==========================================
// 8. REGISTRASI SERVICE WORKER (MODE OFFLINE)
// ==========================================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const tagScript = document.querySelector('script[src*="script.js"]');
    const roolUrl = tagScript ? new URL(".", tagScript.src).href : "./";
    navigator.serviceWorker
      .register(roolUrl + "sw.js")
      .then(() => console.log("Mode offline Darun Najah aktif."))
      .catch((err) => console.error("Gagal memuat Service Worker:", err));
  });
}

// ==========================================
// 9. GESTURE USAP (SWIPE) PINDAH HALAMAN BACAAN
// ==========================================
const tombolPrevHalaman = document.getElementById("nav-prev");
const tombolNextHalaman = document.getElementById("nav-next");

if (tombolPrevHalaman || tombolNextHalaman) {
  let sentuhMulaiX = 0;
  let sentuhMulaiY = 0;

  document.addEventListener(
    "touchstart",
    (e) => {
      sentuhMulaiX = e.changedTouches[0].screenX;
      sentuhMulaiY = e.changedTouches[0].screenY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      const selisihX = e.changedTouches[0].screenX - sentuhMulaiX;
      const selisihY = e.changedTouches[0].screenY - sentuhMulaiY;

      // Pastikan gerakan dominan mendatar (> 95px) agar tidak bentrok dengan scroll
      if (Math.abs(selisihX) > 95 && Math.abs(selisihY) < 45) {
        if (selisihX > 0 && tombolNextHalaman && !tombolNextHalaman.classList.contains("disabled")) {
          window.location.href = tombolNextHalaman.href;
        } else if (selisihX < 0 && tombolPrevHalaman && !tombolPrevHalaman.classList.contains("disabled")) {
          window.location.href = tombolPrevHalaman.href;
        }
      }
    },
    { passive: true }
  );
}