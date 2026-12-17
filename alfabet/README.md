# Alfabet A–Z — Little Lab

Halaman statis untuk mengenal **26 huruf alfabet A–Z**. Dibuat untuk
balita, tanpa akun, iklan, skor, library, atau file audio.

## Isi

- Grid kartu huruf besar; ketuk kartu untuk membuka tampilan detail.
- Setiap kartu punya ilustrasi SVG contoh kata dan warna pelangi yang
  berbeda per huruf.
- Detail menampilkan ilustrasi besar, huruf besar, huruf kecil, cara
  baca, contoh kata dua bahasa, nomor urut, dan jenis huruf
  (vokal/konsonan). Ketuk huruf/ilustrasi di detail untuk animasi kecil.
- Navigasi dengan tombol panah, geser (swipe), atau keyboard
  (`←`, `→`, `Esc`).
- Speaker Web Speech API: speaker utama mengucapkan nama huruf sesuai
  bahasa aktif; speaker pada baris cara baca mengucapkan nama huruf
  dari bahasa satunya. Kalau perangkat tidak mendukung Web Speech API,
  tombol speaker disembunyikan dan panduan cara baca tetap tampil.
- Mode terang/gelap dan bahasa Indonesia/English tersimpan di
  `localStorage` (`littlelab.theme`, `littlelab.lang`).
- Tidak ada status gagal atau skor.

## Data huruf

Data ada di `app.js` (`LETTERS`): 26 huruf, nama ucapan Indonesia dan
English, panduan cara baca, dan contoh kata dua bahasa. Contoh kata
dipilih sederhana dan lazim untuk anak. Pasangan Indonesia/English
memakai objek yang sama supaya satu ilustrasi bisa dipakai untuk kedua
bahasa (misalnya Donat/Donut, Elang/Eagle, Gitar/Guitar, Sepatu/Shoe).

## Ikon & aset

- `icon.svg` — favicon huruf A dan a.
- `apple-touch-icon.png` — ikon 180 × 180 untuk iOS.
- 26 ilustrasi contoh kata (`#art-a` sampai `#art-z`) ditanam sebagai
  `<symbol>` SVG inline di `index.html`, jadi tetap tampil saat file
  dibuka lewat `file://` tanpa gambar eksternal.
- Ikon navigasi ditanam sebagai SVG di halaman.

Tidak ada foto, font, atau audio pihak ketiga yang diunduh. Semua
teks, contoh, dan ikon dibuat untuk Little Lab.

## Kredit

Dibuat untuk **Besta** — © 2026 **Little Lab**. Kode mengikuti lisensi
GPL-3.0 repo utama (lihat [`../LICENSE`](../LICENSE)).
