# Angka & Hitung — Little Lab

Halaman statis untuk mengenal **angka 1–10** dan berlatih menghitung.
Dibuat untuk balita, tanpa akun, iklan, skor, library, atau file audio.

## Isi

- Angka besar 1–10 dengan nama dua bahasa (Satu/One sampai
  Sepuluh/Ten), angka satunya ditampilkan kecil sebagai pembanding.
- Panggung hitung berisi bintang SVG sejumlah angka yang dipilih.
  Ketuk bintang untuk menyalakannya; ketuk lagi untuk mematikannya.
- Status hitung di bawah bintang menunjukkan berapa yang sudah
  menyala, misalnya "3 dari 5 bintang". Saat semua menyala, muncul
  pesan "Semua 5 bintang sudah dihitung!".
- Tombol **Hitung semua** menyalakan bintang satu per satu secara
  berurutan; tombol berubah menjadi **Berhenti** selama berjalan.
  Tombol **Ulangi** mematikan semua bintang.
- Pemilih angka 1–10, tombol panah, geser (swipe) di panggung, dan
  keyboard (`←`, `→`) untuk berpindah angka. Mengganti angka
  mengatur ulang hitungan; mengganti bahasa tidak.
- Speaker Web Speech API membacakan nama angka sesuai bahasa aktif.
  Kalau perangkat tidak mendukung Web Speech API, tombol speaker
  disembunyikan.
- Mode terang/gelap dan bahasa Indonesia/English tersimpan di
  `localStorage` (`littlelab.theme`, `littlelab.lang`).
- Mendukung `prefers-reduced-motion`: animasi dan transisi dimatikan.
- Tidak ada status gagal atau skor.

## File

- `index.html` — kerangka halaman, sprite bintang SVG, meta/OG.
- `style.css` — tema gelap/terang, tata letak, animasi, reduced-motion.
- `app.js` — data angka, i18n, speaker, logika hitung dan navigasi.
- `icon.svg` — ikon 64×64; `apple-touch-icon.png` — ikon 180×180.
