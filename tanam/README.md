# Tanam & Tumbuh · Little Lab

App statis untuk anak 2 tahun: merawat biji kecil sampai jadi bunga mekar.

## Cara main

- Dua tombol besar: **Siram** dan **Sinar Matahari**. Ketuk bergantian untuk
  menaikkan tahap tumbuh. Tombol berikutnya ditandai cincin emas dan petunjuk
  teks; mengetuk tombol yang sama dua kali tetap dirayakan (animasi + suara
  penyemangat), tanpa hukuman dan tanpa skor.
- Enam tahap: Biji → Biji Pecah (akar) → Tunas → Daun Banyak → Kuncup →
  Bunga Mekar (+ kupu-kupu datang). Setiap tahap nama ID/EN, cara baca, dan
  kalimat yang dibacakan (speechSynthesis `id-ID`/`en-US`).
- Siram memunculkan penyiram air yang menuang tetes air; Sinar Matahari
  memunculkan berkas sinar dari matahari kecil di pojok.
- Setelah mekar, tombol **Tanam Lagi** mengulang dari biji dengan warna
  bunga berganti tiap putaran (merah → kuning → ungu → oranye).
- Titik progres 6 tahap di bawah kalimat. Ketuk gambar atau tombol Dengar
  untuk mengulang kalimat tahap saat ini.

## Konvensi Little Lab

- Tanpa library/build step/akun/iklan/skor. Font sistem, ikon SVG hand-coded.
- Tema (`littlelab.theme`, gelap default / terang krem) dan bahasa
  (`littlelab.lang`, ID default / EN) berbagi localStorage dengan hub.
- Semua teks dwibahasa via dictionary di `app.js`.
- `prefers-reduced-motion` dihormati (animasi putar/kupu-kupu/petunjuk mati).
- OG/canonical `https://bluurik.github.io/littlelab/tanam/`,
  og:image `../solar/img/sun.jpg`, favicon `icon.svg`,
  `apple-touch-icon.png` dirujuk (digenerate saat instalasi).

## File

- `index.html` — struktur + adegan SVG (pot, 6 tahap tanaman, penyiram, matahari)
- `style.css` — tema, animasi tumbuh/siram/sinar, tombol rawat besar
- `app.js` — logika tahap, dictionary ID/EN, suara
- `icon.svg` — tunas di pot + matahari
