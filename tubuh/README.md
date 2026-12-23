# Bengkel Tubuhku · Inside My Body

Aplikasi statis Little Lab untuk balita: menjelajah bagian dalam tubuh dengan
karakter kartun ramah. Dibuat untuk Besta. Tanpa build, tanpa akun, tanpa iklan,
tanpa skor, dan tanpa pelacakan.

## Kegiatan

1. **Perjalanan Apel** (`Apple Journey`)
   - Apel berkarakter bergerak dari **mulut → kerongkongan → lambung → usus halus
     → usus besar**.
   - Anak dapat mengetuk **Lanjut**, memilih bagian tubuh lewat tombol, atau
     mendengar penjelasan ID/EN.
   - Organ disorot dengan lembut; apel bergerak mengikuti jalur. Ada kilau
     perayaan di akhir, tanpa skor.
   - Istilah sains: memakai **lambung** untuk organ (bukan “perut”), serta
     **usus halus** dan **usus besar**. Teks menyebut kerja gigi, air liur,
     cairan pencernaan, penyerapan sari makanan, dan penyerapan air di usus
     besar secara sederhana.

2. **Detak Jantung** (`Heartbeat`)
   - Karakter kartun melompat saat **Lompat** diketuk dan beristirahat saat
     **Istirahat** diketuk.
   - Jantung berkarakter di dada berdenyut lebih cepat saat aktif; suara detak
     lembut dibuat dengan Web Audio (dua denyut per siklus) dan ikut cepat.
   - Aktivitas menurun perlahan setelah beberapa detik tanpa lompatan.
   - Pesan sains: jantung memompa darah; saat bergerak otot butuh lebih banyak
     oksigen sehingga jantung berdetak lebih cepat. Ini simulasi sederhana, bukan
     alat medis dan tidak menampilkan angka medis.
   - Tanpa berkas audio eksternal: suara memakai Web Audio dan Web Speech API.
     Bila perangkat tidak mendukung suara, kegiatan tetap berjalan secara visual.

## Aksesibilitas & bahasa

- Dua bahasa (Indonesia/English) tersimpan di `localStorage` kunci
  `littlelab.lang`; tema gelap/terang di `littlelab.theme` (sama dengan Little
  Lab).
- Tombol suara, tema, dan bahasa berada di header; semua target sentuh minimal
  44×44 px.
- Tab kegiatan memakai peran ARIA `tablist`/`tab`/`tabpanel`, mendukung tombol
  panah kiri/kanan, `Home`, dan `End`.
- Panel langkah memakai `aria-live="polite"` agar perubahan langkah diumumkan.
- Animasi dihormati lewat `prefers-reduced-motion`; tanpa gerakan, apel tetap
  pindah posisi dan teks/suara tetap berfungsi.
- Ikon hand-coded SVG; tidak memakai emoji untuk UI.

## Berkas

- `index.html` — struktur halaman, dua panggung SVG, panel, catatan orang tua.
- `style.css` — tema gelap/terang, tata letak responsif, animasi lembut.
- `app.js` — mesin langkah, perpindahan apel, detak jantung Web Audio, suara
  Web Speech, bahasa/tema.
- `icon.svg` & `apple-touch-icon.png` — ikon aplikasi (SVG asli, PNG 180×180
  dirender dari SVG yang sama).
- `/timer.js` — timer bermain Little Lab bersama (dimuat di akhir halaman).

## Aset & lisensi

Semua ilustrasi adalah SVG asli yang ditulis khusus untuk proyek ini; tidak ada
foto, audio, atau aset pihak ketiga. Kode mengikuti lisensi MIT repositori
Little Lab.

## Integrasi

- Kartu hub ditambahkan di `index.html` dengan kategori `science`, teks ID/EN di
  `hub.js`, dan gaya latar di `hub-redesign.css`.
- `sw.js` memasukkan direktori `tubuh` ke daftar precache agar bisa offline.
- Halaman memakai URL bersih `/tubuh/` (tanpa `.html`) sesuai konfigurasi Cloudflare (`wrangler.jsonc` + `_redirects`).
