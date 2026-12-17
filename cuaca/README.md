# Cuaca Hari Ini · Little Lab

Ketuk tombol cuaca dan lihat langitnya berubah. Untuk anak sekitar 2 tahun,
bilingual Indonesia/English, tanpa iklan, tanpa akun, tanpa skor.

## Cara main

Lima tombol cuaca besar di bawah adegan:

- **Cerah / Sunny** — Matahari tersenyum, sinarnya berputar pelan, burung
  terbang, kupu-kupu di taman.
- **Berawan / Cloudy** — awan putih besar melayang pelan-pelan.
- **Hujan / Rainy** — awan abu, tetes hujan jatuh, genangan dengan riak di
  tanah, bunga mekar.
- **Badai Petir / Thunderstorm** — awan gelap dan kilat kuning lucu yang
  menyambar sesekali dengan tulisan "Duar!". Sengaja tidak menakutkan dan
  tanpa suara keras; kalimatnya mengajak tetap di dalam rumah.
- **Pelangi / Rainbow** — hujan reda, pelangi melengkung muncul, Matahari
  mengintip dari balik awan.

Setiap ganti cuaca: nama besar ID/EN + cara baca + kalimat sederhana yang
dibacakan otomatis (tombol speaker untuk mengulang, ketuk adegan juga bisa).
Ada tombol **Cuaca Acak**. Pohon dan bunga di tanah ikut bereaksi terhadap
cuaca. Kartu orang tua mengajak mencocokkan dengan langit sungguhan dan
mengingatkan keamanan saat petir.

## Teknis

- Statis, tanpa library/build: `index.html`, `style.css`, `app.js`, `icon.svg`.
- `apple-touch-icon.png` dirujuk di HTML, dibuat saat instalasi ke Mac.
- Tema (`littlelab.theme`) dan bahasa (`littlelab.lang`) berbagi dengan hub
  dan app Little Lab lain lewat `localStorage`.
- Suara memakai `speechSynthesis` (id-ID/en-US, rate 0.85, pitch 1.1).
- Menghormati `prefers-reduced-motion`.
