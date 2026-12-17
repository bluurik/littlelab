# Bentuk di Sekitar Kita — Little Lab

Halaman statis untuk mengenal **8 bentuk dasar** dan menemukan
contohnya di sekitar kita. Dibuat untuk balita, tanpa akun, iklan,
skor, library, atau file audio.

## Isi

- 8 bentuk: **Lingkaran, Persegi, Segitiga, Persegi Panjang, Oval,
  Bintang, Hati, dan Setengah Lingkaran**. Nama dua bahasa
  (Circle, Square, Triangle, Rectangle, Oval, Star, Heart,
  Semicircle) ditampilkan sebagai pembanding.
- Panggung bentuk besar yang bisa diketuk untuk animasi kecil dan
  mendengar nama bentuk. Tombol speaker di samping nama mengucapkan
  nama sesuai bahasa aktif.
- Kartu **Di sekitar kita / Around us** berisi ilustrasi contoh
  benda, nama dua bahasa, kalimat contoh, dan speaker untuk
  membacakan kalimatnya:
  - Roda / Wheel — Lingkaran
  - Kotak / Box — Persegi
  - Atap / Roof — Segitiga
  - Pintu / Door — Persegi Panjang
  - Telur / Egg — Oval
  - Bintang Laut / Starfish — Bintang
  - Daun / Leaf — Hati
  - Semangka / Watermelon — Setengah Lingkaran
- Fakta singkat dua bahasa di bawah pemilih bentuk; akurat dan
  sesuai usia, misalnya bintang laut bukan ikan dan setengah
  lingkaran adalah separuh lingkaran.
- Pemilih bentuk 4×2 di HP / 8 kolom di layar lebar, tombol panah,
  geser (swipe) di panggung, dan keyboard (`←`, `→`). Pemilih dibuat
  sekali supaya fokus tetap terjaga saat bahasa diganti.
- Mode terang/gelap dan bahasa Indonesia/English tersimpan di
  `localStorage` (`littlelab.theme`, `littlelab.lang`).
- Mendukung `prefers-reduced-motion`; kalau perangkat tidak
  mendukung Web Speech API, tombol speaker disembunyikan.
- Tidak ada status gagal atau skor.

## File

- `index.html` — kerangka halaman, meta/OG.
- `style.css` — tema gelap/terang, tata letak, animasi, reduced-motion.
- `app.js` — data bentuk, ilustrasi SVG, i18n, speaker, navigasi.
- `icon.svg` — ikon 64×64; `apple-touch-icon.png` — ikon 180×180.
