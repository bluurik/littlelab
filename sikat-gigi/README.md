# Timer Sikat Gigi · Toothbrushing Timer

Pendamping menyikat gigi untuk balita di Little Lab. Mulut terbuka dengan gigi atas dan bawah
disikat sikat yang bergerak di permukaan gigi sesuai zona, dengan cincin kemajuan dan hitung mundur besar.

## Cara main

1. Pilih durasi: 0:30 / 1:00 (latihan) atau 2:00 (standar, bawaan).
2. Ketuk **Mulai**. Sikat bergerak dan busa bermunculan.
3. Setiap seperempat waktu, zona berganti dan diumumkan dengan suara +
   teks: gigi atas → gigi bawah → sisi kiri → sisi kanan. Posisi sikat
   berpindah mengikuti zona.
4. **Jeda** menghentikan timer dan animasi; **Lanjut** meneruskan;
   **Ulangi** kembali ke awal.
5. Selesai: gigi berkilau, gelembung beterbangan, dan suara
   "Hebat! Gigimu bersih dan berkilau!" — perayaan sesaat, tanpa skor.

## Catatan

- Bilingual ID/EN dan tema terang/gelap mengikuti pilihan di homepage
  (`littlelab.lang` / `littlelab.theme` di localStorage).
- Suara memakai speechSynthesis perangkat (id-ID / en-US).
- Kartu orang tua: sikat 2× sehari 2 menit, pasta sebesar biji beras
  untuk balita, tetap dampingi anak. Timer ini pendamping, bukan
  pengganti pengawasan.
- `apple-touch-icon.png` dirujuk di HTML; file-nya digenerate dari
  `icon.svg` saat instalasi ke Mac.

## File

- `index.html` — struktur + adegan SVG gigi & sikat
- `style.css` — tema, posisi sikat per zona, animasi busa/kilau
- `app.js` — timer, zona, suara, bahasa, tema
- `icon.svg` — ikon gigi tersenyum + sikat
