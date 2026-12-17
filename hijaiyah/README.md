# Huruf Hijaiyah — Little Lab

Halaman statis untuk mengenal **28 huruf hijaiyah inti** (alif sampai
ya). Dibuat untuk balita, tanpa akun, iklan, skor, library, atau file
audio.

## Isi

- Grid kartu huruf besar **dari kanan ke kiri** (Alif di kanan atas,
  urutan Alif–Ya). Ketuk kartu untuk membuka tampilan detail.
- Baris **Metode Ummi · Jilid 1** dengan dua tahap: **Huruf** (huruf
  tunggal tanpa harakat) dan **Fathah** (huruf berharakat fathah).
  Tahap Fathah menampilkan bunyi pendek langsung, misalnya `بَ`
  dibaca `ba`, sesuai alur umum Ummi Jilid 1: kenali huruf tunggal,
  lalu huruf berharakat fathah, dibaca langsung tanpa dieja.
- Detail menampilkan tulisan Arab, nama Latin, cara baca, baris
  fathah (`اَ → a`) dengan speaker, contoh kata Arab berharakat,
  transliterasi, arti Indonesia/English, nomor urut, dan chip Ummi.
- Navigasi RTL: huruf berikutnya ada di sebelah kiri, jadi tombol
  panah kiri, `←`, atau geser ke kiri maju ke huruf berikutnya; panah
  kanan, `→`, atau geser ke kanan kembali ke huruf sebelumnya. `Esc`
  menutup detail.
- Speaker Web Speech API: speaker utama mengucapkan nama Latin sesuai
  bahasa aktif. Tombol speaker di baris cara baca mencoba voice Arab
  (`ar-SA`) bila tersedia; kalau tidak ada, kembali ke nama Latin agar
  tetap terdengar jelas. Tombol speaker di baris fathah mengucapkan
  bacaan fathah dengan voice Arab bila ada, atau bunyi pendeknya
  (`a`, `ba`, `ta`, ...) dengan voice bahasa aktif. Kalau perangkat
  tidak mendukung Web Speech API, tombol speaker disembunyikan dan
  panduan tetap tampil.
- Mode terang/gelap dan bahasa Indonesia/English tersimpan di
  `localStorage` (`littlelab.theme`, `littlelab.lang`).
- Ketuk huruf besar di detail untuk animasi kecil; tidak ada status
  gagal atau skor.

## Data huruf

Data ada di `app.js` (`LETTERS`): 28 huruf inti, nama Latin, tulisan
Arab, bentuk fathah (`fathahAr`), bunyi fathah pendek (`fathah`),
contoh kata Arab berharakat, transliterasi, dan arti dua bahasa.

Contoh kata dipilih sederhana dan lazim untuk anak. Ejaan transliterasi
mengikuti kebiasaan Indonesia (misalnya `tsa`, `dzal`, `syin`, `shad`,
`dhad`, `tha`, `zha`). Lam-alif dan hamzah belum dimasukkan supaya
daftar tetap 28 huruf inti. Penyesuaian dengan Metode Ummi bersifat
urutan dan pendekatan belajar; tidak ada materi buku Ummi yang disalin.

## Ikon & aset

- `icon.svg` — favicon alif dengan aksen bulan sabit dan bintang.
- `apple-touch-icon.png` — ikon 180 × 180 untuk iOS.
- Ikon navigasi ditanam sebagai SVG di halaman.

Tidak ada foto, font, atau audio pihak ketiga yang diunduh. Semua
teks, contoh, dan ikon dibuat untuk Little Lab.

## Kredit

Dibuat untuk **Besta** — © 2026 **Little Lab**. Kode mengikuti lisensi
GPL-3.0 repo utama (lihat [`../LICENSE`](../LICENSE)).
