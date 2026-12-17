# Mengenal Hewan 🐾

App kedua di **[Little Lab](../README.md)** — dibuat untuk **Besta** 💛

49 hewan dalam 4 kelompok, plus tab **Semua** untuk melihat semuanya. Foto asli, nama Indonesia + Inggris, panduan **cara
baca**, tombol **speaker** untuk mendengar pengucapan nama dalam bahasa Indonesia
dan Inggris, dan satu fakta singkat untuk tiap hewan. Ada mode **terang/gelap**
dan bahasa **Indonesia/English**. Suara memakai voice bawaan perangkat (Web
Speech API), jadi tidak perlu file audio.

Tanpa iklan, tanpa skor, tanpa "salah", dan tanpa akun.

## Cara main

1. Buka `hewan/index.html` (atau kartu **Mengenal Hewan** di hub Little Lab).
2. Pilih tab: 🐾 **Semua**, 🏠 **Rumahan**, 🌳 **Liar**, 🌊 **Air**, atau
   🐞 **Kecil** (di mode English: All, Home, Wild, Water, Small). Tab Semua
   menampilkan ke-49 hewan sekaligus.
3. Ketuk kartu hewan → foto besar, nama dua bahasa, cara baca, info kecil, dan
   satu fakta.
4. Ketuk tombol **speaker** di samping nama atau di baris cara baca untuk
   mendengar pengucapannya. Nama Indonesia dan Inggris bisa didengar keduanya.
5. Pindah hewan dengan tombol **‹ ›**, **menggeser foto**, atau tombol panah
   di keyboard. Tutup dengan **✕** atau **Esc**.
6. Ketuk fotonya untuk kejutan kecil (bintang dan jejak kaki). 🐾
7. Tombol **matahari/bulan** (SVG) mengganti mode terang/gelap; tombol
   **ID | EN** mengganti bahasa seluruh app.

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
- Speaker di samping nama utama mengucapkan nama sesuai bahasa yang aktif.
  Speaker di baris cara baca mengucapkan nama dari bahasa satunya. Jadi kedua
  bahasa selalu bisa didengar tanpa perlu mengganti mode.
- Panduan cara baca tetap berupa teks; tombol speaker mengucapkan **nama asli**
  lewat voice bawaan perangkat, bukan membaca ejaan "ket" atau "KOO-ching".
- Tidak ada file audio. Kalau perangkat belum punya voice bahasa tersebut,
  browser memakai voice default (logat bisa terdengar berbeda). Kalau browser
  sama sekali tidak mendukung Web Speech API, tombol speaker disembunyikan dan
  panduan teks tetap tersedia.

## Isi

| Tab / kelompok | Hewan |
| --- | --- |
| 🐾 Semua | Ke-49 hewan (tampilan awal) |
| 🏠 Rumahan | Kucing, Anjing, Ayam, Sapi, Kambing, Bebek, Kuda, Domba, Kelinci, Babi, Kerbau, Merpati |
| 🌳 Liar | Singa, Harimau, Gajah, Monyet, Jerapah, Zebra, Orangutan, Beruang, Rusa, Kanguru, Panda, Serigala |
| 🌊 Air | Ikan Mas, Paus, Lumba-lumba, Gurita, Kepiting, Penyu, Hiu, Bintang Laut, Ubur-ubur, Kuda Laut, Penguin, Buaya |
| 🐞 Kecil | Burung Hantu, Kupu-kupu, Lebah, Semut, Tikus, Katak, Capung, Belalang, Siput, Laba-laba, Kunang-kunang, Ulat, Kura-kura |

Tiap hewan punya:

- `name` — nama Indonesia dan Inggris, mis. `{ id: 'Kucing', en: 'Cat' }`
- `group` — salah satu dari empat kelompok hewan: `rumahan`, `liar`,
  `laut` (tampil sebagai Air/Water), atau `kecil`. Tab Semua bukan
  kelompok; ia menampilkan seluruh koleksi.
- `info` — dua info kecil dalam dua bahasa, mis. 🐾 *Berkaki empat* /
  *Four legs* dan 🍽️ *Suka ikan* / *Loves fish*
- `fact` — satu kalimat fakta yang ramah balita, dalam dua bahasa
- `pron` — cara baca nama dari bahasa satunya (teks; tombol speaker
  mengucapkan nama aslinya lewat voice perangkat):
  - `pron.en` — cara baca nama Inggris, dipakai di mode ID.
    Contoh: Cat → `ket`.
  - `pron.id` — cara baca nama Indonesia, dipakai di mode EN.
    Contoh: Kucing → `KOO-ching`.

## Struktur

```
hewan/
├── index.html              halaman app (tema & bahasa dipasang di <head>)
├── style.css               tampilan gelap/terang, tombol besar, ramah HP
├── app.js                  data 49 hewan + teks ID/EN + suara + logika tab, grid, kartu besar
├── icon.svg                favicon jejak kaki
├── apple-touch-icon.png    ikon 180 × 180 untuk Layar Utama iOS
├── img/                    49 foto (640 × 480 JPEG, total ± 3,0 MB)
└── README.md
```

Popup memakai `100dvh` supaya tetap muat saat address bar HP muncul, dan di
layar sentuh efek blur dimatikan agar lebih ringan. Kartu dibuka lewat
`pointerup` dengan pengaman klik "hantu" Safari iOS.

Semua foto sudah diperkecil dan dipotong ke 4:3 supaya ringan dan seragam.
Tidak ada file audio; pengucapan memakai voice bawaan perangkat.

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

## Suara pengucapan

Di kartu besar ada dua tombol speaker:

- **di samping nama utama** — mengucapkan nama sesuai bahasa yang aktif
  (ID atau EN);
- **di baris cara baca** — mengucapkan nama dari bahasa satunya.

Keduanya memakai **Web Speech API**, yaitu voice bawaan browser/perangkat.
Tidak ada file MP3 dan tidak ada library tambahan. Tombol otomatis memilih voice
`id-ID` atau `en-US`, memperlambat tempo sedikit supaya jelas untuk balita, dan
mematikan ucapan sebelumnya saat tombol lain ditekan.

Kalau voice bahasa belum terpasang:

- **iPhone / iPad**: Settings → Accessibility → Spoken Content → Voices →
  Indonesian / English.
- **Android**: Settings → System → Languages & input → Text-to-speech.
- **macOS**: System Settings → Accessibility → Spoken Content → System Voice →
  Manage Voices.

Suara hewan (meong, gonggong, dan sebagainya) belum ada — yang baru tersedia
adalah pengucapan nama hewan.

## Foto & lisensi

Semua foto berasal dari [Wikimedia Commons](https://commons.wikimedia.org/)
dengan lisensi bebas. Foto sudah dipotong ke 4:3 dan diperkecil ke 640 × 480
untuk dipakai di app; lisensi aslinya tetap berlaku dan atribusi di bawah ini
wajib dipertahankan.

| Hewan | Foto | Pemotret | Lisensi |
| --- | --- | --- | --- |
| Kucing (Cat) | [Siam lilacpoint.jpg](https://commons.wikimedia.org/wiki/File:Siam_lilacpoint.jpg) | Karin Langner-Bahmann | CC BY-SA 3.0 |
| Anjing (Dog) | [Labrador on Quantock (2175262184).jpg](https://commons.wikimedia.org/wiki/File:Labrador_on_Quantock_(2175262184).jpg) | IDS.photos | CC BY-SA 2.0 |
| Ayam (Chicken) | [Male and female chicken sitting together.jpg](https://commons.wikimedia.org/wiki/File:Male_and_female_chicken_sitting_together.jpg) | Andrei Niemimäki | CC BY-SA 2.0 |
| Sapi (Cow) | [Cow (Fleckvieh breed) Oeschinensee Slaunger 2009-07-07.jpg](https://commons.wikimedia.org/wiki/File:Cow_(Fleckvieh_breed)_Oeschinensee_Slaunger_2009-07-07.jpg) | Kim Hansen | CC BY-SA 3.0 |
| Kambing (Goat) | [Hausziege 04.jpg](https://commons.wikimedia.org/wiki/File:Hausziege_04.jpg) | Armin Kübelbeck | CC BY-SA 3.0 |
| Bebek (Duck) | [Anas platyrhynchos male female quadrat.jpg](https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_male_female_quadrat.jpg) | Richard Bartz | CC BY-SA 2.5 |
| Kuda (Horse) | [Domestic horse at Suryachaur and the mountains in the back1.jpg](https://commons.wikimedia.org/wiki/File:Domestic_horse_at_Suryachaur_and_the_mountains_in_the_back1.jpg) | Shadow Ayush | CC BY-SA 4.0 |
| Domba (Sheep) | [Sheep in a field in Alsager 02.jpg](https://commons.wikimedia.org/wiki/File:Sheep_in_a_field_in_Alsager_02.jpg) | Dominic Nelson | CC BY-SA 4.0 |
| Kelinci (Rabbit) | [Domestic rabbit with large ears.jpg](https://commons.wikimedia.org/wiki/File:Domestic_rabbit_with_large_ears.jpg) | Sunandshade | CC BY-SA 4.0 |
| Babi (Pig) | [Pigs in Mud - geograph.org.uk - 345571.jpg](https://commons.wikimedia.org/wiki/File:Pigs_in_Mud_-_geograph.org.uk_-_345571.jpg) | Will Lovell | CC BY-SA 2.0 |
| Kerbau (Buffalo) | [San Vicente, Carabao, Buffalo, Palawan, Philippines.jpg](https://commons.wikimedia.org/wiki/File:San_Vicente,_Carabao,_Buffalo,_Palawan,_Philippines.jpg) | Vyacheslav Argenberg | CC BY 4.0 |
| Merpati (Pigeon) | [Common pigeon at Waterlow Park, London 01.jpg](https://commons.wikimedia.org/wiki/File:Common_pigeon_at_Waterlow_Park,_London_01.jpg) | Satdeep Gill | CC BY-SA 4.0 |
| Singa (Lion) | [020 The lion king Snyggve in the Serengeti National Park Photo by Giles Laurent.jpg](https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg) | Giles Laurent | CC BY-SA 4.0 |
| Harimau (Tiger) | [Bengal tiger (Panthera tigris tigris) female 3 crop.jpg](https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris)_female_3_crop.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Gajah (Elephant) | [178 Male African bush elephant in Etosha National Park Photo by Giles Laurent.jpg](https://commons.wikimedia.org/wiki/File:178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg) | Giles Laurent | CC BY-SA 4.0 |
| Monyet (Monkey) | [Ubud Monkey Family.jpg](https://commons.wikimedia.org/wiki/File:Ubud_Monkey_Family.jpg) | Deerpeter | CC BY-SA 4.0 |
| Jerapah (Giraffe) | [Rothschild's giraffe (Giraffa camelopardalis rothschildi) - Murchison Falls National Park.jpg](https://commons.wikimedia.org/wiki/File:Rothschild%27s_giraffe_(Giraffa_camelopardalis_rothschildi)_-_Murchison_Falls_National_Park.jpg) | Thomas Fuhrmann | CC BY-SA 4.0 |
| Zebra (Zebra) | [Equus quagga burchellii - Etosha, 2014.jpg](https://commons.wikimedia.org/wiki/File:Equus_quagga_burchellii_-_Etosha,_2014.jpg) | Yathin S Krishnappa | CC BY-SA 3.0 |
| Orangutan (Orangutan) | [Orangutan Kalimantan.jpg](https://commons.wikimedia.org/wiki/File:Orangutan_Kalimantan.jpg) | Ridwan0810 | CC BY-SA 4.0 |
| Beruang (Bear) | [Eurasian brown bear (Ursus arctos arctos) female 1.jpg](https://commons.wikimedia.org/wiki/File:Eurasian_brown_bear_(Ursus_arctos_arctos)_female_1.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Rusa (Deer) | [Red Deer Poing.JPG](https://commons.wikimedia.org/wiki/File:Red_Deer_Poing.JPG) | Martin Falbisoner | CC BY-SA 3.0 |
| Kanguru (Kangaroo) | [Eastern Grey Kangaroo Feeding edited.jpg](https://commons.wikimedia.org/wiki/File:Eastern_Grey_Kangaroo_Feeding_edited.jpg) | Eastern_Grey_Kangaroo_Feeding.jpg:  Toby Hudson
derivative work:  Durova (  talk ) | CC BY-SA 3.0 |
| Panda (Panda) | [Panda eating bamboo in Panda Base.jpg](https://commons.wikimedia.org/wiki/File:Panda_eating_bamboo_in_Panda_Base.jpg) | MspreilsCN | CC BY 4.0 |
| Serigala (Wolf) | [Front view of a resting Canis lupus ssp.jpg](https://commons.wikimedia.org/wiki/File:Front_view_of_a_resting_Canis_lupus_ssp.jpg) | Gary Kramer | Public domain |
| Ikan Mas (Goldfish) | [Gold fish1.jpg](https://commons.wikimedia.org/wiki/File:Gold_fish1.jpg) | לינה אבוגוש | CC BY-SA 3.0 |
| Paus (Whale) | [Humpback whale breaching off Cabo San Lucas.jpg](https://commons.wikimedia.org/wiki/File:Humpback_whale_breaching_off_Cabo_San_Lucas.jpg) | Juan Cruzado Cortés | CC BY 4.0 |
| Lumba-lumba (Dolphin) | [Tursiops truncatus 01.jpg](https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_01.jpg) | NASA | Public domain |
| Gurita (Octopus) | [Octopus2.jpg](https://commons.wikimedia.org/wiki/File:Octopus2.jpg) | albert kok | CC BY-SA 3.0 |
| Kepiting (Crab) | [Cancer pagurus.jpg](https://commons.wikimedia.org/wiki/File:Cancer_pagurus.jpg) | Hans Hillewaert | CC BY-SA 4.0 |
| Penyu (Sea Turtle) | [Green sea turtle (Chelonia mydas) Moorea.jpg](https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Hiu (Shark) | [White shark.jpg](https://commons.wikimedia.org/wiki/File:White_shark.jpg) | Pterantula (Terry Goss) at en.wikipedia | CC BY 2.5 |
| Bintang Laut (Starfish) | [Starfish 02 (paulshaffner).jpg](https://commons.wikimedia.org/wiki/File:Starfish_02_(paulshaffner).jpg) | Paul Shaffner, Iringa, Tanzania | CC BY 2.0 |
| Ubur-ubur (Jellyfish) | [Moon jellyfish in Rågårdsdal 4.jpg](https://commons.wikimedia.org/wiki/File:Moon_jellyfish_in_R%C3%A5g%C3%A5rdsdal_4.jpg) | W.carter | CC BY-SA 4.0 |
| Kuda Laut (Seahorse) | [Caballito de mar común (Hippocampus hippocampus), Parque natural de la Arrábida, Portugal, 2020-07-21, DD 74.jpg](https://commons.wikimedia.org/wiki/File:Caballito_de_mar_com%C3%BAn_(Hippocampus_hippocampus),_Parque_natural_de_la_Arr%C3%A1bida,_Portugal,_2020-07-21,_DD_74.jpg) | Diego Delso | CC BY-SA 4.0 |
| Penguin (Penguin) | [Penguin in Antarctica jumping out of the water.jpg](https://commons.wikimedia.org/wiki/File:Penguin_in_Antarctica_jumping_out_of_the_water.jpg) | Christopher Michel | CC BY 2.0 |
| Buaya (Crocodile) | [Nile crocodile head.jpg](https://commons.wikimedia.org/wiki/File:Nile_crocodile_head.jpg) | Leigh Bedford | CC BY 2.0 |
| Burung Hantu (Owl) | [American Barn Owl (Tyto furcata guatemalae), Orange Walk.jpg](https://commons.wikimedia.org/wiki/File:American_Barn_Owl_(Tyto_furcata_guatemalae),_Orange_Walk.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| Kupu-kupu (Butterfly) | [0 Belle-dame (Vanessa cardui) - Echinacea purpurea - Havré (3).jpg](https://commons.wikimedia.org/wiki/File:0_Belle-dame_(Vanessa_cardui)_-_Echinacea_purpurea_-_Havr%C3%A9_(3).jpg) | Jean-Pol GRANDMONT | CC BY 3.0 |
| Lebah (Bee) | [Apis mellifera Western honey bee.jpg](https://commons.wikimedia.org/wiki/File:Apis_mellifera_Western_honey_bee.jpg) | Andreas Trepte | CC BY-SA 2.5 |
| Semut (Ant) | [Red Ant - March 2025.jpg](https://commons.wikimedia.org/wiki/File:Red_Ant_-_March_2025.jpg) | Samantha Henneke | CC BY 2.0 |
| Tikus (Mouse) | [Мышь 2.jpg](https://commons.wikimedia.org/wiki/File:%D0%9C%D1%8B%D1%88%D1%8C_2.jpg) | George Shuklin | CC BY-SA 1.0 |
| Katak (Frog) | [Red-eyed Leaf Frog (49661076226).jpg](https://commons.wikimedia.org/wiki/File:Red-eyed_Leaf_Frog_(49661076226).jpg) | Charlie Jackson | CC BY 2.0 |
| Capung (Dragonfly) | [A Red Skimmer Dragonfly perched on a stem of a shrub.jpg](https://commons.wikimedia.org/wiki/File:A_Red_Skimmer_Dragonfly_perched_on_a_stem_of_a_shrub.jpg) | BarryTheOctopus | CC BY-SA 4.0 |
| Belalang (Grasshopper) | [Green grasshopper (Acrididae) on leaf in Uganda.jpg](https://commons.wikimedia.org/wiki/File:Green_grasshopper_(Acrididae)_on_leaf_in_Uganda.jpg) | Ssemmanda will | CC BY-SA 4.0 |
| Siput (Snail) | [Garden snail crossing the sidewalk.jpg](https://commons.wikimedia.org/wiki/File:Garden_snail_crossing_the_sidewalk.jpg) | Grendelkhan | CC BY-SA 3.0 |
| Laba-laba (Spider) | [Argiope aurantia - ventral view.jpg](https://commons.wikimedia.org/wiki/File:Argiope_aurantia_-_ventral_view.jpg) | The Cosmonaut | CC BY-SA 2.5 ca |
| Kunang-kunang (Firefly) | [Photinus pyralis Firefly 3.jpg](https://commons.wikimedia.org/wiki/File:Photinus_pyralis_Firefly_3.jpg) | art farmer from evansville indiana, usa | CC BY-SA 2.0 |
| Ulat (Caterpillar) | [Smerinthus ocellatus caterpillar - Keila.jpg](https://commons.wikimedia.org/wiki/File:Smerinthus_ocellatus_caterpillar_-_Keila.jpg) | Ivar Leidus | CC BY-SA 4.0 |
| Kura-kura (Tortoise) | [Spur-thighed tortoise (Testudo graeca ibera) Babadag.jpg](https://commons.wikimedia.org/wiki/File:Spur-thighed_tortoise_(Testudo_graeca_ibera)_Babadag.jpg) | Charles J. Sharp | CC BY-SA 4.0 |

---

Dibuat untuk **Besta** 💛 · © 2026 **Little Lab**

## Hewan tambahan 2026-12-17 (beruang kutub, anjing laut + 14 hewan baru)

- Beruang kutub: "Polar bear in Arctic Alaska.jpg" — Terry Debruyne, U.S. Fish and Wildlife Service — Public domain (Wikimedia Commons)
- Anjing laut: "Weaned harp seal pup.jpg" — Lysogeny — CC BY-SA 4.0 (Wikimedia Commons)

# Kredit foto hewan baru (Wikimedia Commons)

Foto di-crop tengah dan di-resize 640×480 dari file aslinya.

- **koala.jpg** — "Koala eucalyptus.JPG" oleh Pouts31 — CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Koala_eucalyptus.JPG
- **flamingo.jpg** — "Flamingos Laguna Colorada.jpg" oleh Valdiney Pimenta — CC BY 2.0 — https://commons.wikimedia.org/wiki/File:Flamingos_Laguna_Colorada.jpg
- **merak.jpg** — "Indian peafowl, commonly known as a peacock, with its vibrant tail feathers fully displayed.jpg" oleh Godwin Borg — CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Indian_peafowl,_commonly_known_as_a_peacock,_with_its_vibrant_tail_feathers_fully_displayed.jpg
- **landak.jpg** — "Erinaceus europaeus (Linnaeus, 1758).jpg" oleh Michael Gäbler — CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Erinaceus_europaeus_(Linnaeus,_1758).jpg
- **tupai.jpg** — "Squirrel posing.jpg" oleh Peter Trimming — CC BY 2.0 — https://commons.wikimedia.org/wiki/File:Squirrel_posing.jpg
- **kelelawar.jpg** — "Fruit bat hanging from tree branch in city.jpg" oleh Tyler Regan — CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Fruit_bat_hanging_from_tree_branch_in_city.jpg
- **kuda-nil.jpg** — "Hippopotamus in water.jpg" oleh Tumwinekenneth — CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Hippopotamus_in_water.jpg
- **badak.jpg** — "Rhinoceros in South Africa adjusted.jpg" oleh Komencanto, modified by ArtMechanic — Public domain — https://commons.wikimedia.org/wiki/File:Rhinoceros_in_South_Africa_adjusted.jpg
- **cheetah.jpg** — "Cheetah (Acinonyx jubatus) female 2.jpg" oleh Charles J. Sharp — CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Cheetah_(Acinonyx_jubatus)_female_2.jpg
- **gorila.jpg** — "Gorilla gorilla gorilla8.jpg" oleh tidak tercatat — CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Gorilla_gorilla_gorilla8.jpg
- **unta.jpg** — "Decorated one-humped Camel, Camelus dromedarius, at Puri Sea Beach, Odisha, India.jpg" oleh Joydeep Chakraborty — CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Decorated_one-humped_Camel,_Camelus_dromedarius,_at_Puri_Sea_Beach,_Odisha,_India.jpg
- **rubah.jpg** — "Alaska Red Fox (Vulpes vulpes).jpg" oleh Gregory "Slobirdr" Smith — CC BY-SA 2.0 — https://commons.wikimedia.org/wiki/File:Alaska_Red_Fox_(Vulpes_vulpes).jpg
- **komodo.jpg** — "Varanus komodoensis, Komodo Island, Indonesia, 20250822 1332 2808.jpg" oleh Jakub Hałun — CC BY 4.0 — https://commons.wikimedia.org/wiki/File:Varanus_komodoensis,_Komodo_Island,_Indonesia,_20250822_1332_2808.jpg
- **elang.jpg** — "Weisskopf Seeadler haliaeetus leucocephalus 8 amk.jpg" oleh AngMoKio — CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Weisskopf_Seeadler_haliaeetus_leucocephalus_8_amk.jpg
