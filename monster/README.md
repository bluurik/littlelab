# Pabrik Monster Ajaib · Magic Monster Factory

Aplikasi Little Lab untuk merakit monster lucu, menghidupkannya, lalu
mengajaknya bermain. Anak memilih warna, bentuk tubuh, mata, mulut, dan
aksesori; monster bisa diacak, digelitik, diberi makan, diajak lompat,
dan dirakit ulang. Tanpa skor, jawaban benar/salah, iklan, akun, atau
library eksternal.

- URL: `/monster/`
- Kategori hub: `play` (Kebiasaan & Game)
- Bahasa: Indonesia & English (tersimpan di `littlelab.lang`)
- Tema: terang & gelap (tersimpan di `littlelab.theme`)
- Suara: nyala/mati (tersimpan di `littlelab.sound`)

## Fitur

- **Perakit monster**: 5 warna, 3 bentuk tubuh, 3 pilihan mata,
  8 mulut, dan 5 aksesori. Semua pratinjau dibuat dengan SVG inline,
  tanpa emoji untuk ikon UI.
- **Acak**: mengacak seluruh bagian monster sekaligus.
- **Hidupkan!**: memindahkan mode ke ajakan bermain, memutar tawa
  monster, animasi dansa, dan konfeti (kecuali reduced-motion).
- **Bermain**: ketuk monster untuk menggelitik; tombol Beri Makan
  menerbangkan camilan SVG ke monster lalu suara kunyah; tombol Lompat
  membuat monster melompat; tombol Rakit Ulang kembali ke perakit.
- **Reset**: mengembalikan monster ke tampilan awal dan mode perakit.
- **Suara Web Audio lokal**: pop, tawa monster, kunyah, dan boing.
  Tidak ada TTS, tidak ada audio eksternal.

## Aksesibilitas

- Tab perakit memakai `role="tablist"`, `role="tab"`,
  `role="tabpanel"`, `aria-selected`, dan navigasi keyboard panah
  kiri/kanan, Home, End.
- Tombol opsi memakai `aria-pressed`; tombol monster punya label yang
  berubah sesuai mode; status memakai `role="status"` dan
  `aria-live="polite"`.
- Fokus dipindahkan ke tombol monster saat monster dihidupkan dan ke
  tab aktif saat kembali ke perakit.
- Target sentuh minimal 44px, fokus keyboard jelas, dan
  `prefers-reduced-motion` mematikan animasi, konfeti, serta camilan
  terbang tanpa menghilangkan fungsi.

## Berkas

- `index.html` — struktur halaman, sprite camilan SVG, ikon UI inline,
  dan catatan orang tua.
- `style.css` — token tema terang/gelap, tata letak panggung + perakit,
  animasi, breakpoint, dan reduced-motion.
- `app.js` — data monster, render SVG, tab/opsi, mode hidup, Web Audio,
  konfeti, bintang, persistensi, dan i18n.
- `icon.svg` — ikon aplikasi.
- `apple-touch-icon.png` — ikon 180×180 RGB full-bleed.

## Integrasi

Terdaftar di `apps.json` dengan slug `monster`, kartu hub di
`index.html` + `hub.js`, gaya kartu di `hub-redesign.css`, precache di
`sw.js` (`APP_DIRS`), dan entri di `sitemap.xml`. Tidak ada aset foto
atau audio CDN khusus aplikasi ini.

## Inspirasi

Diadaptasi dari `little_lab_pabrik_monster_ajaib.html` (Tailwind +
Google Fonts dihapus, diganti CSS/JS lokal Little Lab). Bentuk tubuh,
mata, mulut, aksesori, dan efek suara mengikuti inspirasi tersebut,
dengan tambahan aksesibilitas, dua bahasa, tema terang/gelap,
persistensi, dan mode reduced-motion.

Dibuat untuk Besta.
