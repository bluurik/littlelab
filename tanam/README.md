# Tanam & Tumbuh · Little Lab

App statis untuk anak 2 tahun: memilih bibit lalu merawatnya sampai
tumbuh dan panen.

## Cara main

- **Pilih bibit** di empat kartu bergambar: **Bunga**, **Bunga Matahari**,
  **Tomat**, dan **Wortel**. Memilih bibit memulai ulang dari tahap biji;
  anak boleh berganti bibit kapan saja (termasuk saat animasi berjalan).
- Dua tombol besar: **Siram** dan **Sinar Matahari**. Ketuk bergantian untuk
  menaikkan tahap tumbuh. Tombol berikutnya ditandai cincin emas dan petunjuk
  teks; mengetuk tombol yang sama dua kali tetap dirayakan (animasi + suara
  penyemangat), tanpa hukuman dan tanpa skor.
- Masing-masing bibit punya enam tahap bergambar sendiri:
  - **Bunga**: Biji → Biji Pecah (akar) → Tunas → Daun Banyak → Kuncup →
    Bunga Mekar.
  - **Bunga Matahari**: Biji → Biji Pecah → Tunas → Daun Lebat → Kuncup →
    Bunga Matahari.
  - **Tomat**: Biji → Biji Pecah → Tunas → Daun Banyak → Bunga Kuning →
    Tomat Merah.
  - **Wortel**: Biji → Biji Pecah → Tunas → Daun Wortel → Akar Tumbuh →
    Wortel Siap (siap dipanen).
  Setiap tahap punya nama ID/EN, cara baca, dan kalimat yang dibacakan
  (speechSynthesis `id-ID`/`en-US`).
- Siram memunculkan penyiram air yang menuang tetes air; Sinar Matahari
  memunculkan berkas sinar dari matahari kecil di pojok. Kupu-kupu muncul
  saat tanaman selesai.
- Setelah selesai, tombol **Tanam Lagi** mengulang dari biji: bibit lain
  ditanam ulang jenis yang sama; khusus Bunga, warna kelopak berganti tiap
  putaran (merah → kuning → ungu → oranye).
- Titik progres 6 tahap di bawah kalimat. Ketuk gambar atau tombol Dengar
  untuk mengulang kalimat tahap saat ini.

## Konvensi Little Lab

- Tanpa library/build step/akun/iklan/skor. Font sistem, ikon SVG hand-coded.
- Tema (`littlelab.theme`, gelap default / terang krem) dan bahasa
  (`littlelab.lang`, ID default / EN) berbagi localStorage dengan hub.
- Semua teks dwibahasa via dictionary di `app.js`.
- `prefers-reduced-motion` dihormati (animasi putar/kupu-kupu/petunjuk mati).
- OG/canonical `https://littlelab.my.id/tanam/`,
  og:image `../solar/img/sun.jpg`, favicon `icon.svg`,
  `apple-touch-icon.png` dirujuk (digenerate saat instalasi).

## File

- `index.html` — struktur + pemilih 4 bibit + adegan SVG (pot, 4×6 tahap
  tanaman, penyiram, matahari, kupu-kupu)
- `style.css` — tema, gaya pemilih bibit, animasi tumbuh/siram/sinar, tombol rawat besar
- `app.js` — logika tahap & bibit, dictionary ID/EN, suara
- `icon.svg` — tunas di pot + matahari
