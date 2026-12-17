# Fase Bulan

App Little Lab untuk melihat Bulan berubah bentuk dari malam ke malam.
Dibuat untuk Besta.

## Isi

- 8 fase: Bulan Baru, Sabit Muda, Paruh Pertama, Cembung Muda,
  Bulan Purnama, Cembung Tua, Paruh Terakhir, Sabit Tua.
- Bulan besar di langit malam (SVG hand-coded, bentuk terang dihitung
  dari posisi siklus) — ketuk untuk dengar namanya + ledakan bintang,
  geser atau ketuk panah untuk berganti fase, atau ketuk mini Bulan
  di bawah panel.
- Nama Indonesia/English, cara baca, chip hari ke-berapa dan persen
  terang, fakta singkat dua bahasa, speaker nama fase.
- **Animasi berjalan sendiri**: app membuka di Bulan Purnama lalu
  fasenya bergerak halus mengecil ke sabit dan berputar terus
  (satu siklus ±18 detik). Tombol **Jeda/Putar** untuk pause;
  navigasi manual (panah/geser/mini-Bulan/malam ini) ikut menjeda.
  Diam otomatis bila perangkat memakai reduced-motion.
- Tombol **Bulan malam ini**: fase kira-kira hari ini dari siklus
  sinodis 29,53 hari (perkiraan, bukan efemeris presisi).
- Penjelasan sederhana kenapa bentuk Bulan terlihat berubah.
- Tema terang/gelap dan bahasa ID/EN tersimpan (`littlelab.theme`,
  `littlelab.lang`), berbagi kunci dengan app Little Lab lain.
  Langitnya sendiri selalu gelap supaya Bulan bersinar.

## File

- `index.html` — halaman + meta/OG/canonical (`.../bulan/`).
- `style.css` — gaya halaman.
- `app.js` — data 8 fase + logika (tanpa library).
- `icon.svg`, `apple-touch-icon.png` — ikon.
