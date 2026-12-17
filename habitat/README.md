# Hewan & Rumahnya / Animal Homes

App Little Lab: jelajahi 4 habitat dan tebak di mana hewan tinggal.
Tanpa skor, tanpa benar/salah, tanpa akun/iklan.

## Cara main

- **Jelajah** — ketuk habitat (Hutan, Laut, Padang Rumput, Kutub),
  lihat foto asli habitatnya dan grid foto hewan penghuninya. Ketuk foto
  hewan untuk nama ID/EN, cara baca, dan kalimat "Orangutan tinggal
  di hutan." yang dibacakan.
- **Tebak Rumahnya** — satu foto hewan tampil, anak mengetuk 1 dari
  4 tombol habitat. Cocok: "Betul! …" + foto melompat gembira.
  Tidak cocok: "Hmm, … tinggalnya di …" dan tombol yang benar
  berdenyut emas. Tombol Hewan Berikutnya untuk hewan baru.

Tema (gelap/terang) dan bahasa (ID/EN) berbagi dengan hub lewat
localStorage `littlelab.theme` / `littlelab.lang`.

## Hewan per habitat

- **Hutan**: orangutan, harimau, monyet, burung hantu, kupu-kupu, panda
- **Laut**: paus, lumba-lumba, hiu, penyu, gurita, bintang laut
- **Padang Rumput**: singa, zebra, jerapah, gajah, kangguru, rusa
- **Kutub**: penguin, beruang kutub, anjing laut

## Foto

Sebagian besar foto dipakai ulang dari app Mengenal Hewan lewat
`../hewan/img/<nama>.jpg` — kredit lisensinya ada di
`../hewan/README.md`.

Dua foto baru khusus habitat kutub, dari Wikimedia Commons,
di-crop/resize 640×480:

- `img/beruang-kutub.jpg` — "Polar bear in Arctic Alaska.jpg"
  oleh Terry Debruyne, U.S. Fish and Wildlife Service.
  Lisensi: Public domain.
  https://commons.wikimedia.org/wiki/File:Polar_bear_in_Arctic_Alaska.jpg
- `img/anjing-laut.jpg` — "Weaned harp seal pup.jpg" oleh Lysogeny.
  Lisensi: CC BY-SA 4.0.
  https://commons.wikimedia.org/wiki/File:Weaned_harp_seal_pup.jpg

## Kredit foto habitat

Latar habitat adalah foto asli dari Wikimedia Commons,
di-crop/resize 960×540:

- `img/hutan.jpg` — "Khao Yai, Thailand, Giant tree roots in the
  jungle.jpg" oleh Vyacheslav Argenberg. Lisensi: CC BY 4.0.
  https://commons.wikimedia.org/wiki/File:Khao_Yai,_Thailand,_Giant_tree_roots_in_the_jungle.jpg
- `img/laut.jpg` — "Colorful underwater landscape of a coral
  reef.jpg" oleh Jim E Maragos, U.S. Fish and Wildlife Service.
  Lisensi: Public domain.
  https://commons.wikimedia.org/wiki/File:Colorful_underwater_landscape_of_a_coral_reef.jpg
- `img/padang.jpg` — "Savanna Grasslands (199168845).jpeg" oleh
  Javier Puig Ochoa. Lisensi: CC BY 3.0.
  https://commons.wikimedia.org/wiki/File:Savanna_Grasslands_(199168845).jpeg
- `img/kutub.jpg` — "Iceberg in the Ilulissat Icefjord, Greenland
  (54066377302).jpg" oleh Christoph Strässler.
  Lisensi: CC BY-SA 2.0.
  https://commons.wikimedia.org/wiki/File:Iceberg_in_the_Ilulissat_Icefjord,_Greenland_(54066377302).jpg

## File

- `index.html`, `style.css`, `app.js` — app-nya
- `icon.svg` — favicon (apple-touch-icon.png digenerate saat instalasi)
- `img/` — 2 foto hewan kutub + 4 foto latar habitat
