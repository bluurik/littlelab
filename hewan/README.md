# Mengenal Hewan 🐾

App kedua di **[Little Lab](../README.md)** — dibuat untuk **Besta** 💛

24 hewan dalam 4 kelompok. Foto asli, nama Indonesia + Inggris, panduan **cara
baca** (teks, bukan suara), dan satu fakta singkat untuk tiap hewan. Ada mode
**terang/gelap** dan bahasa **Indonesia/English**. **Belum ada suara** — suara
hewan menyusul.

Tanpa iklan, tanpa skor, tanpa "salah", dan jalan tanpa internet.

## Cara main

1. Buka `hewan/index.html` (atau kartu **Mengenal Hewan** di hub Little Lab).
2. Pilih kelompok: 🏠 **Rumahan**, 🌳 **Liar**, 🌊 **Laut**, atau 🐞 **Kecil**
   (di mode English: Home, Wild, Ocean, Small).
3. Ketuk kartu hewan → foto besar, nama dua bahasa, cara baca, info kecil, dan
   satu fakta.
4. Pindah hewan dengan tombol **‹ ›**, **menggeser foto**, atau tombol panah
   di keyboard. Tutup dengan **✕** atau **Esc**.
5. Ketuk fotonya untuk kejutan kecil (bintang dan jejak kaki). 🐾
6. Tombol **☀️/🌙** mengganti mode terang/gelap; tombol **ID | EN** mengganti
   bahasa seluruh app.

## Tema & bahasa

- Pilihan disimpan di `localStorage` dengan kunci `littlelab.theme`
  (`dark` / `light`) dan `littlelab.lang` (`id` / `en`), sama seperti hub
  Little Lab. Jadi kalau di hub sudah pilih terang + English, app ini langsung
  ikut.
- Skrip kecil di `<head>` memasang tema dan bahasa sebelum halaman tampil
  supaya tidak berkedip.
- Di mode **ID**: nama utama bahasa Indonesia, nama Inggris kecil di bawahnya,
  dan baris **"Cara baca Cat: ket"** membantu mengucapkan nama Inggrisnya.
- Di mode **EN**: nama utama bahasa Inggris, nama Indonesia kecil di bawahnya,
  dan baris **"Say Kucing: KOO-ching"** membantu mengucapkan nama Indonesianya.
- Semua panduan cara baca hanya **teks** — tidak ada file audio atau suara.

## Isi

| Kelompok | Hewan |
| --- | --- |
| 🏠 Rumahan | Kucing, Anjing, Ayam, Sapi, Kambing, Bebek |
| 🌳 Liar | Singa, Harimau, Gajah, Monyet, Jerapah, Zebra |
| 🌊 Laut | Ikan, Paus, Lumba-lumba, Gurita, Kepiting, Kura-kura |
| 🐞 Kecil | Burung Hantu, Kupu-kupu, Lebah, Semut, Tikus, Katak |

Tiap hewan punya:

- `name` — nama Indonesia dan Inggris, mis. `{ id: 'Kucing', en: 'Cat' }`
- `group` — salah satu dari empat kelompok di atas
- `info` — dua info kecil dalam dua bahasa, mis. 🐾 *Berkaki empat* /
  *Four legs* dan 🍽️ *Suka ikan* / *Loves fish*
- `fact` — satu kalimat fakta yang ramah balita, dalam dua bahasa
- `pron` — cara baca nama dari bahasa satunya (teks, bukan audio):
  - `pron.en` — cara baca nama Inggris, dipakai di mode ID.
    Contoh: Cat → `ket`.
  - `pron.id` — cara baca nama Indonesia, dipakai di mode EN.
    Contoh: Kucing → `KOO-ching`.

## Struktur

```
hewan/
├── index.html   halaman app (tema & bahasa dipasang di <head>)
├── style.css    tampilan gelap/terang, tombol besar, ramah HP
├── app.js       data 24 hewan + teks ID/EN + logika tab, grid, kartu besar
├── img/         24 foto (640 × 480 JPEG, total ± 1,3 MB)
└── README.md
```

Semua foto sudah diperkecil dan dipotong ke 4:3 supaya ringan dan seragam.
Tidak ada file audio.

## Menambah atau mengganti hewan

1. Siapkan foto 4:3 (disarankan 640 × 480) dan simpan sebagai
   `img/<id>.jpg`.
2. Buka `app.js`, tambahkan satu objek ke array `ANIMALS`:

   ```js
   {
     id: 'kelinci',
     name: { id: 'Kelinci', en: 'Rabbit' },
     group: 'rumahan',
     info: {
       id: [['👂', 'Telinga panjang'], ['🥕', 'Suka wortel']],
       en: [['👂', 'Long ears'], ['🥕', 'Loves carrots']],
     },
     fact: {
       id: 'Kelinci suka melompat dan makan wortel.',
       en: 'Rabbits love to hop and eat carrots.',
     },
     pron: { en: 'ra-bit', id: 'KELIN-chee' },
   },
   ```

   `id` harus sama dengan nama file foto. Hewan otomatis muncul di tab
   kelompoknya. Jangan lupa isi `info` dan `fact` versi `en`; kalau kosong,
   teks English akan tampil kosong.

## Suara (nanti)

Saat audio ditambahkan, tempatnya sudah jelas: simpan `audio/<id>.mp3`, lalu
tambahkan tombol speaker di kartu besar. Kode sekarang sengaja tidak memuat
audio sama sekali.

## Foto & lisensi

Semua foto berasal dari [Wikimedia Commons](https://commons.wikimedia.org/)
dengan lisensi bebas. Foto sudah dipotong ke 4:3 dan diperkecil ke 640 × 480
untuk dipakai offline; lisensi aslinya tetap berlaku dan atribusi di bawah ini
wajib dipertahankan.

| Hewan | Foto | Pemotret | Lisensi |
| --- | --- | --- | --- |
| Kucing (Cat) | [Siam lilacpoint.jpg](https://commons.wikimedia.org/wiki/File:Siam_lilacpoint.jpg) | Karin Langner-Bahmann | CC BY-SA 3.0 |
| Anjing (Dog) | [Labrador on Quantock (2175262184).jpg](https://commons.wikimedia.org/wiki/File:Labrador_on_Quantock_(2175262184).jpg) | IDS.photos | CC BY-SA 2.0 |
| Ayam (Chicken) | [Male and female chicken sitting together.jpg](https://commons.wikimedia.org/wiki/File:Male_and_female_chicken_sitting_together.jpg) | Andrei Niemimäki | CC BY-SA 2.0 |
| Sapi (Cow) | [Cow (Fleckvieh breed) Oeschinensee Slaunger 2009-07-07.jpg](https://commons.wikimedia.org/wiki/File:Cow_(Fleckvieh_breed)_Oeschinensee_Slaunger_2009-07-07.jpg) | Kim Hansen | CC BY-SA 3.0 |
| Kambing (Goat) | [Hausziege 04.jpg](https://commons.wikimedia.org/wiki/File:Hausziege_04.jpg) | Armin Kübelbeck | CC BY-SA 3.0 |
| Bebek (Duck) | [Anas platyrhynchos male female quadrat.jpg](https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_male_female_quadrat.jpg) | Richard Bartz | CC BY-SA 2.5 |
| Singa (Lion) | [020 The lion king Snyggve in the Serengeti National Park Photo by Giles Laurent.jpg](https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg) | Giles Laurent | CC BY-SA 4.0 |
| Harimau (Tiger) | [Bengal tiger (Panthera tigris tigris) female 3 crop.jpg](https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris)_female_3_crop.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Gajah (Elephant) | [178 Male African bush elephant in Etosha National Park Photo by Giles Laurent.jpg](https://commons.wikimedia.org/wiki/File:178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg) | Giles Laurent | CC BY-SA 4.0 |
| Monyet (Monkey) | [Ubud Monkey Family.jpg](https://commons.wikimedia.org/wiki/File:Ubud_Monkey_Family.jpg) | Deerpeter | CC BY-SA 4.0 |
| Jerapah (Giraffe) | [Rothschild's giraffe (Giraffa camelopardalis rothschildi) - Murchison Falls National Park.jpg](https://commons.wikimedia.org/wiki/File:Rothschild%27s_giraffe_(Giraffa_camelopardalis_rothschildi)_-_Murchison_Falls_National_Park.jpg) | Thomas Fuhrmann | CC BY-SA 4.0 |
| Zebra (Zebra) | [Equus quagga burchellii - Etosha, 2014.jpg](https://commons.wikimedia.org/wiki/File:Equus_quagga_burchellii_-_Etosha,_2014.jpg) | Yathin S Krishnappa | CC BY-SA 3.0 |
| Ikan (Fish) | [Gold fish1.jpg](https://commons.wikimedia.org/wiki/File:Gold_fish1.jpg) | לינה אבוגוש | CC BY-SA 3.0 |
| Paus (Whale) | [Humpback whale breaching off Cabo San Lucas.jpg](https://commons.wikimedia.org/wiki/File:Humpback_whale_breaching_off_Cabo_San_Lucas.jpg) | Juan Cruzado Cortés | CC BY 4.0 |
| Lumba-lumba (Dolphin) | [Tursiops truncatus 01.jpg](https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_01.jpg) | NASA | Public domain |
| Gurita (Octopus) | [Octopus2.jpg](https://commons.wikimedia.org/wiki/File:Octopus2.jpg) | albert kok | CC BY-SA 3.0 |
| Kepiting (Crab) | [Cancer pagurus.jpg](https://commons.wikimedia.org/wiki/File:Cancer_pagurus.jpg) | Hans Hillewaert | CC BY-SA 4.0 |
| Kura-kura (Turtle) | [Green sea turtle (Chelonia mydas) Moorea.jpg](https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Burung Hantu (Owl) | [American Barn Owl (Tyto furcata guatemalae), Orange Walk.jpg](https://commons.wikimedia.org/wiki/File:American_Barn_Owl_(Tyto_furcata_guatemalae),_Orange_Walk.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Kupu-kupu (Butterfly) | [0 Belle-dame (Vanessa cardui) - Echinacea purpurea - Havré (3).jpg](https://commons.wikimedia.org/wiki/File:0_Belle-dame_(Vanessa_cardui)_-_Echinacea_purpurea_-_Havr%C3%A9_(3).jpg) | Jean-Pol GRANDMONT | CC BY 3.0 |
| Lebah (Bee) | [Apis mellifera Western honey bee.jpg](https://commons.wikimedia.org/wiki/File:Apis_mellifera_Western_honey_bee.jpg) | Andreas Trepte | CC BY-SA 2.5 |
| Semut (Ant) | [Red Ant - March 2025.jpg](https://commons.wikimedia.org/wiki/File:Red_Ant_-_March_2025.jpg) | Samantha Henneke | CC BY 2.0 |
| Tikus (Mouse) | [Мышь 2.jpg](https://commons.wikimedia.org/wiki/File:%D0%9C%D1%8B%D1%88%D1%8C_2.jpg) | George Shuklin | CC BY-SA 1.0 |
| Katak (Frog) | [Red-eyed Leaf Frog (49661076226).jpg](https://commons.wikimedia.org/wiki/File:Red-eyed_Leaf_Frog_(49661076226).jpg) | Charlie Jackson | CC BY 2.0 |
