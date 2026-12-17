# Siang & Malam — Little Lab

App statis untuk anak 2 tahun: Matahari tersenyum di kiri menyinari
Bumi yang berputar pelan. Separuh Bumi yang menghadap Matahari terang
(siang), separuh sebaliknya gelap berbintang (malam). Rumah kecil ikut
berputar di permukaan Bumi — saat rumah di sisi terang tampil
"Siang! Ayo main!", saat masuk sisi gelap "Malam! Waktunya tidur."
dan lampu jendela rumah menyala.

## Cara main

- **Ketuk Bumi** — putaran jadi lebih cepat sebentar, lalu melambat lagi.
- **Tombol Siang / Malam** — melompat ke posisi tengah hari / tengah malam.
- **Jeda / Putar** — menghentikan atau melanjutkan putaran Bumi.
- **Speaker** — mengucapkan kalimat siang/malam (ID/EN).
- Toggle tema (gelap/terang) dan bahasa (ID/EN) tersimpan di
  `localStorage` (`littlelab.theme`, `littlelab.lang`), berbagi dengan
  hub dan app Little Lab lain.

Satu putaran penuh Bumi = 24 detik. Perangkat dengan
`prefers-reduced-motion` mulai dalam keadaan jeda dan tanpa animasi
sinar/bintang.

## Catatan orang tua

Penjelasan di halaman: Bumi berputar seperti gasing; sisi yang
menghadap Matahari mengalami siang, sisi sebaliknya malam; satu
putaran penuh = satu hari. Fakta sederhana dan awet, tanpa angka
yang cepat basi.

## File

- `index.html` — struktur + adegan SVG (Matahari, Bumi, rumah).
- `style.css` — tema gelap/terang via CSS variables.
- `app.js` — putaran Bumi, status siang/malam, suara, bahasa, tema.
- `icon.svg` — ikon app (Matahari + Bumi separuh gelap).

Tanpa library, tanpa build step, tanpa akun/iklan/skor. Canonical:
https://bluurik.github.io/littlelab/siang-malam/
