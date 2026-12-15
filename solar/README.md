# Tata Surya Kecil 🌞

App pertama di **[Little Lab](../README.md)** — dibuat untuk **Besta**.

Simulasi tata surya sederhana untuk balita — terinspirasi dari
[solarsystemscope.com](https://www.solarsystemscope.com/), tapi dibuat jauh lebih
ramah anak: planet memakai **foto asli NASA/ESA**, langit berbintang, tampilan
**3D yang bisa diputar dan di-zoom**, dan **ketuk planet untuk melihat foto besar +
mendengar penjelasannya dalam bahasa Indonesia**. Nama planet ditulis dalam
bahasa Indonesia dan Inggris, misalnya *Matahari (Sun)*. Tombol **speaker ID/EN**
di kartu mengucapkan nama planet dalam bahasa Indonesia atau Inggris.

Tidak ada iklan, tidak ada skor, tidak ada "kalah", dan **tanpa akun** —
foto planet disimpan di folder `img/`, sisanya digambar oleh kode.

## Cara membuka

1. Klik dua kali `solar/index.html` (terbuka di browser).
2. Untuk tampilan penuh, tekan `F11` (Windows) atau `⌃⌘F` (Mac).

Atau lewat server lokal:

```bash
cd learningbesta
python3 -m http.server 8000
# buka http://localhost:8000/solar/
```

## Cara main

| Aksi | Hasil |
| --- | --- |
| Ketuk planet / Matahari / Bulan | planet membesar; kartu menampilkan **foto asli**, info singkat, dan suara |
| Tombol **ID / EN** di kartu | mengucapkan nama planet dalam bahasa Indonesia / Inggris |
| Geser (drag) layar | memutar dan memiringkan pandangan 3D |
| Cubit dua jari / roda mouse | zoom masuk & keluar |
| Tombol **＋ / −** di kanan atas | zoom masuk & keluar |
| Tombol **3D** di kanan atas | berganti tampilan miring (3D) ↔ tampak atas (2D) |
| Tombol **kembali** di kiri atas | kembali ke hub Little Lab |
| Ketuk planet lain | langsung pindah ke planet itu |
| Ketuk langit kosong | menutup kartu (atau muncul kelip bintang + bunyi kecil) |
| Tombol jeda / spasi | jeda animasi |
| Tombol kecepatan **1×** | pelan, normal, cepat |
| Tombol suara | nyalakan / matikan suara & ucapan |
| Tombol putar ulang | kembali ke tampilan awal (dan mode 3D) |
| `Esc` | menutup kartu |
| `+` / `-` / `V` | zoom / ganti mode 3D (untuk orang tua) |

Setiap planet punya tiga info singkat, misalnya:

- **Bumi** — punya 1 bulan · ada air di permukaannya · 1 tahun = 365 hari
- **Mars** — punya 2 bulan · gunung berapi tertinggi · 1 tahun = 687 hari Bumi
- **Yupiter** — punya banyak bulan · badai Bintik Merah Besar · 1 hari hanya 10 jam
- **Saturnus** — bulannya paling banyak · cincinnya dari batu dan es · 1 tahun = 29 tahun Bumi

Saat diketuk, aplikasi mengucapkan: nama → info bulan → satu kalimat fakta.
Contoh: *"Bumi. Bumi punya satu bulan. Bumi adalah rumah kita. Ada laut, pohon,
dan kamu di sini!"* Ucapan otomatis ini berbahasa Indonesia. Untuk mendengar
nama dalam bahasa Inggris, ketuk tombol **EN** di kartu planet.

> Jumlah bulan planet raksasa terus bertambah saat astronom menemukan bulan
> baru (data 2023–2024 saja sudah Yupiter 95, Saturnus 146, Uranus 28, dan
> sesudah itu naik lagi). Karena itu app memakai frasa awet seperti "punya
> banyak bulan" dan "bulannya paling banyak" untuk Yupiter, Saturnus, dan
> Uranus; angka persis hanya dipakai untuk Bumi (1), Mars (2), dan
> Neptunus (16).

## Tampilan 3D & zoom

Planet-planet bergerak pada satu bidang datar (seperti piringan), lalu kamera
"memotretnya" dari sudut miring. Itu sebabnya orbit terlihat seperti elips dan
planet yang dekat tampak sedikit lebih besar daripada yang jauh.

- **Geser** layar untuk memutar ke kiri/kanan dan memiringkan pandangan.
- **Cubit dua jari** atau **roda mouse** untuk zoom masuk dan keluar.
- Tombol **＋ / −** untuk zoom; tombol **3D** untuk berpindah ke tampilan
  tampak atas (2D) dan kembali.
- Ketuk planet: kamera otomatis mendekat dan planet itu naik sedikit supaya
  tidak tertutup kartu.
- Di HP, bidang orbit dibuat lebih tegak supaya planet tidak saling menutup.
  Jarak orbit dan ukuran planet diatur agar Bulan tidak bertabrakan dengan
  Venus atau Mars, dan area ketuk diperbesar sampai 52 px supaya planet kecil
  tetap mudah disentuh.
- Kartu planet mengabaikan klik susulan yang datang terlalu cepat setelah
  ketukan, jadi kartu tidak langsung tertutup sendiri di HP.
- Di posisi mendatar kartunya ikut menyesuaikan; tombol zoom tetap di kanan
  atas dan tombol kembali ada di kiri atas.
- Tombol putar ulang mengembalikan semuanya ke tampilan awal.

## Supaya pengucapan ID/EN bagus

Pengucapan memakai fitur bawaan browser/perangkat (Web Speech API). Tombol
**ID** memakai `id-ID`; tombol **EN** memakai `en-US`. Tidak ada file audio.

- **macOS**: System Settings → Accessibility → Spoken Content → System Voice →
  Manage Voices → centang **Damayanti (Indonesian)** dan voice Inggris.
- **iPhone / iPad**: Settings → Accessibility → Spoken Content → Voices →
  Indonesian / English.
- **Android**: Settings → System → Languages & input → Text-to-speech → install
  bahasa Indonesia dan Inggris.

Jika voice bahasa tersebut belum ada, browser tetap membaca teksnya dengan suara
default (logat akan terdengar aneh). Tombol speaker tetap bisa dipakai; kalau
browser sama sekali tidak mendukung Web Speech API, tombol tidak akan
mengeluarkan suara.

## Mengubah isi

Semua data ada di bagian paling atas `app.js`. Satu planet bentuknya seperti ini:

```js
{
  id: 'mars', name: 'Mars', en: 'Mars', r: 13, orbit: 315, period: 17, ang: 5.3,
  c1: '#ffc0a2', c2: '#e46b41', c3: '#8d3216',
  photo: 'img/mars.jpg',
  say: 'Mars punya dua bulan.',      // kalimat yang diucapkan
  info: [
    ['🌙', 'Punya 2 bulan'],
    ['🏔️', 'Gunung tertinggi di tata surya'],
    ['🕐', '1 tahun = 687 hari Bumi'],
  ],
  fact: 'Mars berwarna merah seperti batu karang.',
}
```

- `name` — nama yang muncul dan diucapkan otomatis (bahasa Indonesia).
- `en` — nama bahasa Inggris, ditampilkan kecil di kartu dan diucapkan tombol
  speaker **EN**: *Matahari (Sun)*.
- `say` — kalimat tambahan (di sini: info bulan). Boleh dihapus.
- `info` — tiga baris info di kartu: `[emoji, teks]`.
- `fact` — kalimat penutup yang diucapkan.
- `photo` — alamat foto. Ganti dengan file Anda sendiri (taruh di `img/`).
- `r` — besar planet. `orbit` — jarak dari Matahari. `period` — lama satu
  putaran (detik). `c1/c2/c3` — warna cadangan kalau foto belum termuat.

Menambah planet baru cukup dengan menambah satu objek di daftar `PLANETS`.

## Foto planet

Foto di folder `img/` berasal dari NASA / ESA dan Wikimedia Commons, diunduh
sekali lalu disimpan lokal di folder app.
Semuanya sudah diperkecil ke maksimal 640 px dan dipotong rapat ke tepi
planet, supaya planet memenuhi bingkai bulatnya (tanpa cincin hitam).
Foto Saturnus disimpan sebagai PNG dengan latar transparan agar **cincinnya
utuh** dan tidak terpotong bingkai bulat.

| Berkas | Objek | Sumber |
| --- | --- | --- |
| `sun.jpg` | Matahari | NASA/SDO — [Wikimedia](https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg) |
| `mercury.jpg` | Merkurius | NASA/JHU APL — [Wikimedia](https://commons.wikimedia.org/wiki/File:Mercury_in_true_color.jpg) |
| `venus.jpg` | Venus | NASA/JPL — [Wikimedia](https://commons.wikimedia.org/wiki/File:Venus-real_color.jpg) |
| `earth.jpg` | Bumi (Blue Marble) | NASA/Apollo 17 — [Wikimedia](https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg) |
| `mars.jpg` | Mars | ESA/Rosetta (CC BY-SA 3.0 IGO) — [Wikimedia](https://commons.wikimedia.org/wiki/File:OSIRIS_Mars_true_color.jpg) |
| `jupiter.jpg` | Yupiter | NASA/ESA — [Wikimedia](https://commons.wikimedia.org/wiki/File:Jupiter_and_its_shrunken_Great_Red_Spot.jpg) |
| `saturn.png` | Saturnus (cincin utuh) | NASA/JPL/SSI — [Wikimedia](https://commons.wikimedia.org/wiki/File:Saturn_during_Equinox.jpg) |
| `uranus.jpg` | Uranus | NASA/JPL — [Wikimedia](https://commons.wikimedia.org/wiki/File:Uranus2.jpg) |
| `neptune.jpg` | Neptunus | NASA/JPL — [Wikimedia](https://commons.wikimedia.org/wiki/File:Neptune_Full.jpg) |
| `moon.jpg` | Bulan | Gregory H. Revera (CC BY-SA 3.0) — [Wikimedia](https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg) |

Untuk pemakaian pribadi di rumah. Jika ingin dipublikasikan, cek lisensi tiap
berkas di halaman Wikimedia-nya (sebagian besar domain publik NASA/ESA, dua
berkas berlisensi CC BY-SA sehingga perlu menyebutkan pembuatnya).

## Tips memakai di tablet

- **iPad**: buka di Safari → Share → *Add to Home Screen* → jalankan dari ikon
  (layar penuh tanpa address bar). Aktifkan *Guided Access* supaya anak tidak
  keluar aplikasi.
- **Android**: Chrome → menu → *Add to Home screen*.
- Nyalakan mode pesawat kalau ingin benar-benar bebas gangguan saat main.

## Isi folder

```
index.html   struktur halaman
style.css    tampilan tombol & kartu
app.js       data planet, animasi, suara (Web Audio + Web Speech), interaksi
img/         foto asli planet (10 berkas, total ± 650 KB)
```

---

Dibuat untuk **Besta** 💛 · © 2026 **Little Lab**
