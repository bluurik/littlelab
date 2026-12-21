# Mengenal Buah & Sayur · Fruits & Vegetables

App Little Lab untuk balita mengenal **10 buah** dan **10 sayur** lewat
20 ilustrasi SVG buatan sendiri. Tanpa build, tanpa library, tanpa akun,
tanpa iklan, dan tanpa skor.

## Isi app

- Dua tab: **Buah** dan **Sayur** (ARIA `tablist` / `tab` / `tabpanel`).
- Setiap kartu menampilkan ilustrasi, nama Indonesia, dan nama English.
- Ketuk kartu untuk membuka dialog detail: ilustrasi besar, nama kedua
  bahasa, cara baca, fakta singkat, dan tombol **Dengar** / **Listen**.
- Bahasa Indonesia/English tersimpan di `littlelab.lang`; tema terang/gelap
  tersimpan di `littlelab.theme`; status suara di `littlelab.sound`.
- Catatan untuk orang tua menjelaskan bahwa kelompok buah/sayur di app ini
  mengikuti kebiasaan dapur. Secara botani, tomat adalah buah dan jagung
  adalah biji-bijian.
- Tanpa audio eksternal: suara memakai Web Speech API dan tetap berjalan
  (tanpa bunyi) bila voice tidak tersedia.

## Daftar

**Buah:** apel, pisang, jeruk, mangga, semangka, stroberi, nanas, anggur,
pepaya, alpukat.

**Sayur:** wortel, tomat, kentang, brokoli, bayam, jagung, labu kuning,
timun, terong, kacang panjang.

## Aset & lisensi

- Semua ilustrasi buah/sayur adalah SVG hand-coded di sprite
  `index.html` (`#art-apel` … `#art-kacang-panjang`).
- `icon.svg` dan `apple-touch-icon.png` (180×180 RGB full-bleed) adalah ikon
  keranjang buah/sayur buatan sendiri.
- Tidak ada foto, audio, atau data pihak ketiga. Tidak ada data pribadi anak
  yang dikirim ke mana pun.

## Aksesibilitas & UI/UX

- Target sentuh minimal 44×44 px untuk semua tombol, tab, dan kartu.
- Dialog memakai `<dialog>` native dengan `aria-labelledby`, fokus awal di
  tombol tutup, tombol Esc, klik backdrop, dan fokus kembali ke kartu asal.
- `aria-label`, `aria-pressed`, `aria-selected`, dan `aria-controls` dipakai
  pada kontrol yang sesuai.
- Ikon UI memakai SVG; tidak ada emoji di antarmuka.
- `prefers-reduced-motion` mematikan animasi.
- Teks dan tombol tetap terbaca di lebar 320 px; pada layar sangat sempit
  label teks tombol kembali disembunyikan, sementara `aria-label` tetap ada.
- Desain responsif: 2 kolom di HP, 3 kolom di tablet, 4 kolom di desktop.

## Integrasi

Sudah terdaftar di `apps.json`, kartu hub di `index.html`, kunci i18n di
`hub.js`, gradasi kartu di `hub-redesign.css`, `APP_DIRS` di `sw.js`,
`sitemap.xml`, dan pola redirect `vercel.json`. Jalankan
`node scripts/doctor.mjs` untuk memeriksa.
