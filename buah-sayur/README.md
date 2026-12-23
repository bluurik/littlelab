# Mengenal Buah & Sayur · Fruits & Vegetables

App Little Lab untuk balita mengenal **10 buah** dan **10 sayur** dengan
template yang sama seperti **Mengenal Hewan**. Tanpa build, tanpa library,
tanpa akun, tanpa iklan, dan tanpa skor.

## Isi app

- Tiga tab kelompok: **Semua**, **Buah**, dan **Sayur** (ARIA `tablist` /
  `tab` / `tabpanel`).
- Mode **Jelajah** dan **Bayangan**: di mode Bayangan, foto item tampil
  buram/tersembunyi, anak memilih salah satu dari tiga nama, lalu jawaban
  dibuka tanpa skor.
- Setiap kartu menampilkan foto dari CDN (`cdn.littlelab.my.id/buah-sayur/img/`),
  nama Indonesia, dan nama English. Kalau foto gagal dimuat, ilustrasi SVG
  hand-coded di sprite `index.html` (`#art-apel` … `#art-kacang-panjang`)
  tampil sebagai cadangan.
- Ketuk kartu untuk membuka kartu besar: foto besar, nama kedua bahasa,
  cara baca nama bahasa satunya, tombol speaker utama dan speaker cara baca,
  chip kelompok + dua chip info (ikon SVG), fakta singkat, panah sebelumnya/
  berikutnya, geser (swipe), keyboard (kiri/kanan/Esc), dan kejutan
  bintang/hati/daun saat foto diketuk.
- Bahasa Indonesia/English tersimpan di `littlelab.lang`; tema terang/gelap
  tersimpan di `littlelab.theme`.
- Catatan untuk orang tua menjelaskan bahwa kelompok buah/sayur di app ini
  mengikuti kebiasaan dapur. Secara botani, tomat adalah buah dan jagung
  adalah biji-bijian.
- Tanpa file audio: suara pengucapan memakai Web Speech API dan tetap
  berjalan (tanpa bunyi) bila voice tidak tersedia; tombol speaker
  disembunyikan bila browser tidak mendukung suara.

## Daftar

**Buah:** apel, pisang, jeruk, mangga, semangka, stroberi, nanas, anggur,
pepaya, alpukat.

**Sayur:** wortel, tomat, kentang, brokoli, bayam, jagung, labu kuning,
timun, terong, kacang panjang.

## Aset & lisensi

- Foto utama dimuat dari CDN `cdn.littlelab.my.id/buah-sayur/img/<id>.jpg`
  (20 file dicek tersedia).
- Ilustrasi cadangan adalah SVG hand-coded di sprite `index.html`.
- `icon.svg` dan `apple-touch-icon.png` (180×180 RGB full-bleed) adalah ikon
  keranjang buah/sayur buatan sendiri.
- Tidak ada audio eksternal atau data pribadi anak yang dikirim ke mana pun.

## Aksesibilitas & UI/UX

- Target sentuh minimal 44×44 px untuk semua tombol, tab, dan kartu.
- Kartu besar memakai `role="dialog"`, `aria-modal="true"`,
  `aria-labelledby`, fokus awal di sheet, tombol Esc, klik latar, swipe,
  panah kiri/kanan, dan fokus kembali ke kartu asal.
- `aria-label`, `aria-pressed`, `aria-selected`, `aria-controls`, dan
  `aria-live` dipakai pada kontrol yang sesuai.
- Ikon UI, ikon chip, dan efek kejutan memakai SVG; tidak ada emoji di
  antarmuka.
- `prefers-reduced-motion` mematikan animasi dan transisi.
- Teks dan tombol tetap terbaca di lebar 320 px; pada layar sangat sempit
  tab dirapatkan dan grid tetap 2 kolom.
- Desain responsif mengikuti template Mengenal Hewan: 2 kolom di HP,
  3 kolom di tablet potret, dan grid fleksibel di desktop.

## Integrasi

Sudah terdaftar di `apps.json`, kartu hub di `index.html` (tepat setelah
**Mengenal Hewan**), kunci i18n di `hub.js`, gradasi kartu di
`hub-redesign.css`, `APP_DIRS` di `sw.js`, dan `sitemap.xml` (clean URL
ditangani Cloudflare). Jalankan `node scripts/doctor.mjs` untuk memeriksa.
