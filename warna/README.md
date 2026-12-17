# Campur Warna · Little Lab

App statis untuk anak ±2 tahun: mencampur warna primer jadi warna sekunder.
Tanpa library/build/akun/iklan/skor. UI dwibahasa Indonesia/English,
tema gelap/terang mengikuti `localStorage` Little Lab
(`littlelab.lang`, `littlelab.theme`).

## Cara main

- Labu besar tersenyum di tengah, tiga labu kecil di bawahnya:
  **Merah, Kuning, Biru** (warna primer).
- Ketuk pertama: cairan labu besar jadi warna itu, nama warna tampil
  besar + cara baca + suara ("Merah!").
- Ketuk kedua warna lain: cairan berubah jadi hasil campuran dan
  diucapkan kalimatnya — "Merah dan kuning jadi oranye!",
  "Kuning dan biru jadi hijau!", "Merah dan biru jadi ungu!"
  (EN: "Red and yellow make orange!" dst).
- Ketuk warna yang sama dua kali: warna tetap, tampil lebih pekat.
- Ketuk ketiga: mulai lagi dari warna baru.
- Tombol **Dengar/Listen** mengulang kalimat terakhir,
  **Ulangi/Reset** mengosongkan labu ("Ketuk warna! / Tap a color!").
- Setiap perubahan: gelembung naik di cairan + labu bergoyang kecil
  (mati pada `prefers-reduced-motion`).

Warna: merah `#e63946`, kuning `#ffd23f`, biru `#3a86ff`,
oranye `#fb8500`, hijau `#2fbf71`, ungu `#8338ec`.
Transisi cairan halus 0,8 detik.

## File

- `index.html` — struktur + OG/canonical `https://bluurik.github.io/littlelab/warna/`
- `style.css` — tema gelap (default) / terang krem via CSS variables
- `app.js` — mekanik campuran, dictionary ID/EN, speechSynthesis
  (id-ID/en-US, rate 0,85, pitch 1,1)
- `icon.svg` — ikon labu oranye dengan gelembung tiga warna primer
