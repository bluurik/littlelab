# Angka & Hitung — Little Lab

Halaman statis untuk mengenal **angka 1–10**, berlatih menghitung, dan
bermain tebak angka. Dibuat untuk balita, tanpa akun, iklan, skor,
library, atau file audio.

## Isi

- Dua mode lewat tab **Kenali** dan **Tebak** (bisa dipilih dengan
  klik, sentuhan, atau keyboard panah/Home/End saat fokus di tab).
- **Kenali:** angka besar 1–10 dengan nama dua bahasa (Satu/One sampai
  Sepuluh/Ten), angka pembanding kecil, dan warna aksen berbeda tiap
  angka. Ketuk angka besar atau tombol **Dengar** untuk mendengar
  namanya.
- Panggung hitung berisi bintang SVG sejumlah angka yang dipilih.
  Ketuk bintang untuk menyalakannya; ketuk lagi untuk mematikannya.
  Setiap bintang yang menyala mengeluarkan bunyi lembut dan jumlah
  terhitung disebutkan.
- Status hitung di bawah bintang menunjukkan berapa yang sudah
  menyala, misalnya "3 dari 5 bintang". Saat semua menyala, muncul
  pesan "Semua 5 bintang sudah dihitung!", konfeti bintang, dan nada
  perayaan.
- Tombol **Hitung semua** menyalakan bintang satu per satu secara
  berurutan sambil menghitung dengan suara; tombol berubah menjadi
  **Berhenti** selama berjalan. Tombol **Ulangi** mematikan semua
  bintang.
- **Tebak:** soal bergantian antara "Mana angka Lima?" (kata → lambang
  angka) dan "Ada berapa bintang?" (bintang bisa diketuk untuk
  menghitung). Ada 3 pilihan angka; jawaban salah bisa dicoba lagi
  tanpa hukuman/skor. Tombol **Soal lain** selalu tersedia, dan
  **Soal berikutnya** muncul setelah jawaban benar.
- Pemilih angka 1–10, tombol panah, geser (swipe) di panggung, dan
  keyboard (`←`, `→`) untuk berpindah angka di mode Kenali. Mengganti
  angka mengatur ulang hitungan; mengganti bahasa tidak.
- Speaker Web Speech API membacakan nama angka dan pertanyaan sesuai
  bahasa aktif; efek bunyi memakai Web Audio lembut tanpa file audio.
  Kalau perangkat tidak mendukung Web Speech API, tombol speaker
  disembunyikan.
- Mode terang/gelap, bahasa Indonesia/English, dan suara (on/off)
  tersimpan di `localStorage` (`littlelab.theme`, `littlelab.lang`,
  `littlelab.sound`).
- Mendukung `prefers-reduced-motion`: animasi, transisi, dan konfeti
  dimatikan.
- Tidak ada status gagal atau skor.

## File

- `index.html` — kerangka halaman, sprite bintang SVG, meta/OG.
- `style.css` — tema gelap/terang, warna angka, tata letak mode, animasi,
  reduced-motion.
- `app.js` — data angka, i18n, suara (Web Speech + Web Audio), logika
  Kenali/Tebak, dan navigasi.
- `icon.svg` — ikon 64×64; `apple-touch-icon.png` — ikon 180×180.
