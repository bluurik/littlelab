# Hujan dari Mana? · Little Lab

App statis untuk anak 2–4 tahun: mengikuti siklus air sederhana dalam
5 tahap yang diketuk berurutan.

## Cara main

- Satu tombol besar **Lanjut** (atau ketuk gambarnya) memajukan tahap.
  Di tahap terakhir tombolnya jadi **Lagi!** dan siklus mulai dari awal.
- Lima tahap: Matahari (memanaskan air) → Uap (naik ke langit) →
  Awan Besar (menggelap) → Hujan (turun) → Genangan (bunga senang,
  pelangi kecil). Setiap tahap nama besar ID/EN, cara baca, dan kalimat
  yang dibacakan (speechSynthesis `id-ID`/`en-US`); tombol Dengar
  mengulang kalimat tahap saat ini.
- Adegan SVG satu layar: matahari tersenyum, awan berwajah, genangan,
  pohon dan bunga di tepi. Animasi ringan: sinar berdenyut, uap naik,
  hujan jatuh, riak genangan.
- Titik progres 5 tahap di bawah kalimat. Tanpa skor, tanpa salah.

## Konvensi Little Lab

- Tanpa library/build step/akun/iklan/skor. Font sistem, ikon SVG hand-coded.
- Tema (`littlelab.theme`, gelap default / terang krem) dan bahasa
  (`littlelab.lang`, ID default / EN) berbagi localStorage dengan hub.
- Semua teks dwibahasa via dictionary di `app.js`.
- `prefers-reduced-motion` dihormati: tidak ada animasi berjalan,
  elemen akhir tiap tahap langsung tampil diam.
- OG/canonical `https://bluurik.github.io/littlelab/hujan/`,
  og:image `../solar/img/sun.jpg`, favicon `icon.svg`,
  `apple-touch-icon.png` dirujuk (digenerate saat instalasi).

## File

- `index.html` — struktur + adegan SVG (matahari, awan, genangan, bunga)
- `style.css` — tema, keadaan adegan per tahap, animasi siklus air
- `app.js` — logika tahap, dictionary ID/EN, suara, uap & hujan
- `icon.svg` — awan tersenyum + tetes hujan + matahari kecil
