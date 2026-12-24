# Little Lab 🧪

Kumpulan simulasi sains sederhana untuk balita.
**Dibuat untuk Besta** 💛 · **Versi 1.0**

Semua app tanpa akun, tanpa iklan, tanpa skor, dan tanpa "kalah" —
cukup buka dan main.

## Versi

Little Lab saat ini **v1.0**. Aturan sederhananya:

- `1.0.x` — perbaikan kecil, typo, atau penyesuaian teknis.
- `1.x` (1.1, 1.2, …) — app baru atau fitur baru.
- `2.0` — perubahan besar yang mengubah cara main atau tampilan secara menyeluruh.

Repo publik: <https://github.com/bluurik/littlelab> · Lisensi kode: MIT
(lihat [`LICENSE`](LICENSE)).

## Isi

| Folder | App | Status |
| --- | --- | --- |
| `solar/` | Tata Surya (planet, 3D, zoom, suara ID/EN) | ✅ siap |
| `hewan/` | Mengenal Hewan (tab Semua + 4 kelompok; foto dari CDN, nama, cara baca, speaker ID/EN, fakta; mode Jelajah + Tebak Bayangan foto buram; tombol Dengar suaranya untuk hewan yang punya rekaman asli; mode terang/gelap, ID/EN) | ✅ siap |
| `buah-sayur/` | Mengenal Buah & Sayur (template Mengenal Hewan; 10 buah + 10 sayur, tab Semua/Buah/Sayur, foto CDN + ilustrasi SVG cadangan, nama ID/EN, cara baca, chip info, fakta, speaker ID/EN, mode Jelajah + Bayangan, mode terang/gelap) | ✅ siap |
| `roket/` | Petualangan Roket (terbang ke Matahari, Bulan, dan semua planet, gambar dari Tata Surya, banner jarak + progress terbang, koleksi bintang) | ✅ siap |
| `laut/` | Menyelam Laut Dalam (kapal selam turun 3 zona laut, 8 hewan kedalaman akurat, banner kedalaman, koleksi bintang) | ✅ siap |
| `alfabet/` | Alfabet A–Z (26 huruf; ilustrasi SVG contoh kata, warna per huruf, cara baca, kata contoh bisa diputar ID/EN, mode terang/gelap, ID/EN) | ✅ siap |
| `hijaiyah/` | Huruf Hijaiyah (28 huruf inti; grid kanan-ke-kiri, mode Ummi Huruf/Fathah, tulisan Arab, cara baca, contoh, bunyi huruf + fathah rekaman asli dari CDN, mode terang/gelap, ID/EN) | ✅ siap |
| `bulan/` | Fase Bulan (8 fase animasi otomatis bisa dijeda, fase malam ini, Kalender Bulan Ini, speaker ID/EN, mode terang/gelap, ID/EN) | ✅ siap |
| `angka/` | Angka & Hitung (1–10, ketuk untuk menghitung, speaker ID/EN) | ✅ siap |
| `matematika/` | Petualangan Matematika (Hitung di sepuluh bingkai, Pasangan angka, Tambah visual; 6 benda SVG, suara ID/EN, tema terang/gelap, tanpa skor) | ✅ siap |
| `bentuk/` | Bentuk di Sekitar Kita (8 bentuk + contoh sehari-hari, speaker ID/EN) | ✅ siap |
| `habitat/` | Hewan & Rumahnya (jelajah + tebak habitat hutan/laut/padang rumput/kutub, latar foto asli) | ✅ siap |
| `warna/` | Campur Warna (5 warna termasuk putih/hitam, campur sampai 3 warna, mode Tebak, koleksi pelangi) | ✅ siap |
| `siang-malam/` | Siang & Malam (Bumi berputar, rumah masuk sisi gelap lampu menyala) | ✅ siap |
| `tenggelam/` | Tenggelam atau Mengapung (tebak dulu, 8 benda, tanpa skor) | ✅ siap |
| `cuaca/` | Cuaca Hari Ini (cerah/berawan/hujan/petir/pelangi) | ✅ siap |
| `hujan/` | Hujan dari Mana? (siklus air 5 tahap diketuk berurutan: matahari → uap → awan → hujan → genangan; bilingual, tanpa skor, reduced-motion) | ✅ siap |
| `tanam/` | Tanam & Tumbuh (siram + sinar matahari, biji sampai bunga mekar) | ✅ siap |
| `sikat-gigi/` | Timer Sikat Gigi (2 menit, 4 zona panduan suara) | ✅ siap |
| `sampah/` | Pilah Sampah (organik vs anorganik, ketuk tong atau geser benda, tanpa skor) | ✅ siap |
| `suara/` | Suara Apa Itu? (tebak bunyi hewan + kendaraan dari rekaman asli, tanpa skor) | ✅ siap |
| `monster/` | Pabrik Monster Ajaib (rakit monster lucu dari warna, tubuh, mata, mulut, 10 pilihan aksesori; acak, hidupkan, gelitik, beri makan sampai kenyang, lompat, menari, main bola; Web Audio, tema terang/gelap, ID/EN, tanpa skor) | ✅ siap |
| `tubuh/` | Bengkel Tubuhku (Perjalanan Apel + Detak Jantung, organ sederhana, speaker ID/EN, mode terang/gelap) | ✅ siap |
| `cetak/` | Halaman Cetak (kartu hewan/alfabet/angka/bentuk siap cetak A4; di menu hamburger) | ✅ siap |

### Halaman untuk orang tua

| Halaman | Isi |
| --- | --- |
| [`panduan.html`](panduan.html) | Panduan Orang Tua: cara main, ide bertanya, pengaturan suara, dan tips aman |
| [`ketentuan.html`](ketentuan.html) | Ketentuan Penggunaan |
| [`privasi.html`](privasi.html) | Kebijakan Privasi |
| [`donasi.html`](donasi.html) | Dukungan dan donasi |

Semua halaman tersedia dalam **Indonesia dan English**, punya tombol tema
terang/gelap, dan bisa dibuka langsung dari hub. Pengunjung baru mulai dari
mode terang + English; pilihan tersimpan dihormati.

Foto hewan, foto buah & sayur, audio sapaan, rekaman Hijaiyah, suara hewan, dan suara kendaraan dimuat dari CDN
`cdn.littlelab.my.id` (bukan dari repo), jadi butuh internet. Timer waktu
bermain otomatis (`timer.js`): sesi 20 menit lalu layar istirahat 2 jam,
tersimpan di `localStorage` (`littlelab.timer`); orang tua membuka kunci
dengan menahan tombol Orang tua 3 detik + soal hitung. Kontak:
`contact@littlelab.my.id`; donasi QRIS Meiword lewat tombol Support Us.

## Tema & bahasa

Hub Little Lab, **Mengenal Hewan**, **Alfabet**, **Huruf Hijaiyah**, **Fase Bulan**, dan keempat
halaman orang tua punya tombol **matahari/bulan** (mode terang/gelap) dan pilihan
bahasa **ID | EN**. Ikon memakai SVG supaya tajam di layar HP. Pilihan tersimpan di browser
(`localStorage`) dengan kunci `littlelab.theme` dan `littlelab.lang`, jadi ikut
terbawa saat pindah antara hub, app, dan halaman informasi. Halaman orang tua
memakai `pages.css`, `pages.js`, dan `theme-init.js` bersama.

## Suara pengucapan

**Tata Surya**, **Mengenal Hewan**, **Alfabet**, **Huruf Hijaiyah**, dan **Fase Bulan** punya
tombol **speaker** untuk mendengar pengucapan nama dalam bahasa Indonesia dan
Inggris. Tata Surya juga otomatis membacakan penjelasan singkat saat planet
diketuk. Di kartu hewan, speaker di samping nama mengucapkan nama sesuai bahasa
aktif, sedangkan speaker di baris cara baca mengucapkan nama dari bahasa satunya.

Di **Alfabet**, speaker utama mengucapkan nama huruf sesuai bahasa aktif,
sedangkan speaker di baris cara baca mengucapkan nama dari bahasa satunya.
Contoh kata Indonesia/English memakai objek yang sama supaya satu ilustrasi
SVG cocok untuk kedua bahasa. Di **Huruf Hijaiyah**, grid tampil dari kanan ke
kiri dengan urutan Alif–Ya dan mode **Huruf** / **Fathah** yang mengikuti alur
umum Metode Ummi Jilid 1. Speaker utama mengucapkan nama Latin sesuai bahasa
aktif; bunyi huruf dan fathah adalah **rekaman suara asli** dari CDN
(`cdn.littlelab.my.id/hijaiyah/audio/huruf/1–28.m4a` dan `.../fathah/1–28.m4a`),
bukan TTS.

Suara selain Hijaiyah memakai **Web Speech API** (voice bawaan browser/perangkat). Kualitas dan
ketersediaan voice tergantung perangkat; kalau voice Indonesia/Inggris belum
terpasang, browser memakai voice default. Panduan cara baca tetap ditampilkan
sebagai teks, jadi app tetap bisa dipakai kalau suara tidak tersedia.

## HP & tablet

Layout dibuat untuk layar sentuh: kartu besar, grid yang menyesuaikan lebar
layar (1 kolom di HP untuk hub, 3 kolom huruf di HP, 2–3 kolom hub dan 4–6 kolom
huruf di tablet/desktop), serta popup yang mengikuti tinggi layar browser
(`100dvh`). Di HP,
efek blur kaca dimatikan supaya gulir lebih ringan dan popup lebih andal, dan
ketukan kartu dibuka lewat sentuhan (`pointerup`) dengan pengaman terhadap
klik susulan Safari iOS. Tombol speaker dibuat 40–46 px supaya mudah ditekan
balita.

**Tata Surya** punya tombol **kembali ke Little Lab** di kiri atas. Di layar
sempit, bidang orbitnya dibuat lebih tegak supaya planet tidak saling menutup,
jarak antarplanet dijaga, dan area ketuk planet diperbesar sampai 52 px. Kartu
planet juga punya pengaman terhadap “klik hantu” setelah ketukan, jadi kartu
tidak langsung tertutup sendiri. Tata Surya tetap bertema gelap dan berbahasa
Indonesia; nama planet memakai Indonesia + Inggris dan tombol speaker ID/EN ada
di kartu planet.

Semua halaman memakai ikon navigasi SVG (bukan emoji) dan menampilkan
**© 2026 Little Lab** di footer.

## Cara membuka

1. Klik dua kali `index.html` → muncul halaman **Little Lab**.
2. Pilih kartu **Tata Surya**, **Mengenal Hewan**, **Alfabet**,
   **Huruf Hijaiyah**, atau **Fase Bulan**.

Atau lewat server lokal:

```bash
cd learningbesta
python3 -m http.server 8000
# hub:            http://localhost:8000
# tata surya:     http://localhost:8000/solar/
# mengenal hewan: http://localhost:8000/hewan/
# alfabet:        http://localhost:8000/alfabet/
# huruf hijaiyah: http://localhost:8000/hijaiyah/
# fase bulan:     http://localhost:8000/bulan/
# panduan:        http://localhost:8000/panduan.html
# ketentuan:      http://localhost:8000/ketentuan.html
# privasi:        http://localhost:8000/privasi.html
# donasi:         http://localhost:8000/donasi.html
```

## Menambah app baru

Ikuti alur di [`docs/APP-SYSTEM.md`](docs/APP-SYSTEM.md). Ringkasnya:

1. Klaim file di `WORKING.md`, lalu jalankan generator:
   `node scripts/new-app.mjs --slug ... --id ... --en ... --category ...`.
2. Lengkapi folder app (`index.html`, CSS, JS, `icon.svg`,
   `apple-touch-icon.png` 180×180 RGB, `README.md`) dan integrasi kartu hub,
   kunci i18n ID/EN, `sw.js`, serta `sitemap.xml`.
3. Jalankan `node scripts/doctor.mjs` sampai 0 error.

Tiap app sengaja dibuat **mandiri** (HTML/CSS/JS sendiri, tanpa library) supaya
mudah ditambah atau dihapus tanpa mengganggu app lain.

## Publikasi

Repo sudah ada di GitHub: <https://github.com/bluurik/littlelab> (branch
`main`). Untuk menerbitkan perubahan dari folder ini:

```bash
cd ~/Documents/learningbesta
git status
git add -A
git commit -m "Little Lab: <ringkasan perubahan>"
git push
```

Cek `git status` dulu sebelum `git add -A` — pastikan tidak ada file pribadi
atau file kerja sementara yang ikut ter-commit (`.gitignore` saat ini hanya
mengecualikan `.DS_Store` dan file `_*.html`).

Hosting utama memakai Cloudflare pada domain **<https://littlelab.my.id>**
(konfigurasi di `wrangler.jsonc`, `_headers`, `_redirects`, dan
`.assetsignore`): clean URL tanpa `.html`, redirect `.html` dan trailing
slash halaman orang tua, serta header keamanan HSTS, CSP (termasuk Web
Analytics Cloudflare tanpa cookie), `X-Frame-Options`,
`X-Content-Type-Options`, dan `Referrer-Policy`. Foto hewan, buah-sayur,
dan audio disajikan lewat CDN `cdn.littlelab.my.id`; file internal
(`README.md`, `scripts/`, `docs/`, `templates/`) tidak ikut ter-deploy.
Deploy ulang berjalan otomatis dari branch `main` setelah `git push`.

- Hub: `https://littlelab.my.id/`
- Tata Surya: `https://littlelab.my.id/solar/`
- Mengenal Hewan: `https://littlelab.my.id/hewan/`
- Alfabet: `https://littlelab.my.id/alfabet/`
- Huruf Hijaiyah: `https://littlelab.my.id/hijaiyah/`
- Panduan orang tua: `https://littlelab.my.id/panduan`

Catatan: sudah mendukung PWA (`manifest.webmanifest` + `sw.js`) sehingga
aset lokal disimpan untuk mode offline setelah kunjungan pertama. File
lokal di perangkat juga tetap bisa dibuka langsung tanpa internet.

Halaman Donasi memakai QRIS Meiword (`qris-meiword.png`, merchant
`meiword_id`, nominal bebas) dan kontak email `contact@littlelab.my.id`. Hub juga
menautkan Meiword Little (`meiword.id/little`) dan Meiword Spell
(`meiword.id/spell`) sebagai tile game di halaman depan.

## Ikon

- `icon.svg` — logo/favicon hub (labu ukur).
- `apple-touch-icon.png` — ikon 180 × 180 untuk "Tambahkan ke Layar Utama" di iOS.
- `hewan/icon.svg` dan `hewan/apple-touch-icon.png` — versi jejak kaki untuk
  Mengenal Hewan.
- `solar/icon.svg` dan `solar/apple-touch-icon.png` — versi planet bercincin
  untuk Tata Surya.
- `alfabet/icon.svg` dan `alfabet/apple-touch-icon.png` — versi huruf A dan a
  untuk Alfabet.
- 26 ilustrasi contoh kata Alfabet ditanam sebagai `<symbol>` SVG inline di
  `alfabet/index.html` (`#art-a` sampai `#art-z`), tanpa file gambar eksternal.
- `hijaiyah/icon.svg` dan `hijaiyah/apple-touch-icon.png` — versi alif dengan
  aksen bulan sabit dan bintang untuk Huruf Hijaiyah.
- Ikon navigasi (kembali, matahari/bulan, panah, tutup, putar, suara, zoom,
  kelompok hewan, ikon huruf) ditanam sebagai SVG di halaman, jadi tidak perlu
  file gambar tambahan dan tampil tajam di semua ukuran layar.

## Kredit

Dibuat untuk **Besta** 💛

© 2026 **Little Lab**. Boleh dipakai untuk belajar dan bermain bersama anak;
mohon jangan menghapus kredit “Dibuat untuk Besta”.

Foto planet berasal dari NASA, ESA, dan Wikimedia Commons — daftar lengkap dan
lisensinya ada di [`solar/README.md`](solar/README.md). Foto hewan juga dari
Wikimedia Commons dengan lisensi bebas — daftar lengkapnya ada di
[`hewan/README.md`](hewan/README.md).

Kode Little Lab berlisensi MIT (lihat [`LICENSE`](LICENSE)); foto-foto
tetap mengikuti lisensi masing-masing seperti tercantum di README tiap app.

### Pengecualian merek & aset

Lisensi MIT di atas berlaku untuk kode sumber, **bukan** untuk aset merek
dan identitas proyek. Nama **Little Lab** dan **Meiword**, logo, ikon, dan
maskot Little Lab (`icon.svg`, `apple-touch-icon.png`, serta ilustrasi logo
di halaman), nama **Meiword**, serta berkas QRIS `qris-meiword.png` dan
identitas merchant `meiword_id` tetap menjadi milik pemiliknya dan tidak
diberikan hak pakai oleh lisensi MIT.

Anda tidak boleh memakai aset merek tersebut untuk nama, logo, atau promosi
produk/layanan lain, atau dengan cara yang menyiratkan afiliasi, dukungan,
atau kerja sama dengan Little Lab/Meiword tanpa izin tertulis. Menyebut nama
Little Lab secara wajar untuk merujuk atau mengkreditkan proyek asli
(misalnya tautan ke repo ini) tetap diperbolehkan.

*English summary: The MIT license covers the source code only. The “Little
Lab” and “Meiword” names, logos, icons, mascot illustrations, `qris-meiword.png`,
and the `meiword_id` merchant identity are not licensed under MIT and may not
be used to brand or promote other products or imply endorsement without
written permission.*
