# Petualangan Matematika · Math Adventure

App Little Lab untuk balita berlatih bilangan awal dengan tiga kegiatan
singkat. Terinspirasi `little_lab_math_adventure.html`, diadaptasi ke
sistem Little Lab: tanpa build, tanpa library, tanpa akun, tanpa iklan,
dan **tanpa skor atau hukuman**. Dibuat untuk Besta.

## Kegiatan

- **Hitung** — benda di sepuluh bingkai (ten-frame) 2×5. Ketuk tiap benda
  untuk menghitung satu per satu; nomor urut muncul di badge dan
  dibacakan. Tombol **Hitung bersama** menghitung berurutan otomatis.
  Pilih satu dari tiga jawaban.
- **Pasangan angka** — bilangan bulat di atas dan dua bagian di bawah,
  salah satunya bertanda tanya. Anak memilih angka yang melengkapi
  pasangan. Setelah benar, bagian yang hilang terisi dan dihiasi titik.
- **Tambah** — dua kelompok benda dengan persamaan visual. Setelah benar,
  kedua kelompok digabung ke satu sepuluh bingkai dengan warna berbeda
  agar jumlahnya terlihat.
- Jawaban benar mendapat pujian lembut, jawaban keliru mendapat pesan
  ajakan mencoba lagi tanpa penalti. Tombol **Soal lain** selalu tersedia
  agar anak tidak terjebak; **Soal berikutnya** muncul setelah benar.
- Enam gambar benda SVG hand-coded: apel, bintang, bebek, kue, roket, daun.
  Tidak memakai emoji di antarmuka.

## Bahasa, tema, suara & aksesibilitas

- Dua bahasa Indonesia/English tersimpan di `littlelab.lang`; tema
  terang/gelap di `littlelab.theme`; suara on/off di `littlelab.sound`.
- Tombol speaker membacakan pertanyaan aktif. Hitungan per benda dan
  pujian jawaban benar juga dibacakan memakai Web Speech API dengan voice
  `id-ID`/`en-US` bila tersedia. Efek bunyi lembut memakai Web Audio API
  (tanpa berkas audio).
- Tab kegiatan memakai ARIA `tablist`/`tab`/`tabpanel` dengan navigasi
  keyboard `←`, `→`, `Home`, `End`.
- Target sentuh semua tombol dan sel hitung minimal 44×44 px; lebar 320 px
  diuji tanpa overflow. `prefers-reduced-motion` mematikan animasi.
- Teks penting memakai `aria-live="polite"`; fokus dipindahkan ke judul
  pertanyaan setelah pindah soal untuk pengguna keyboard/pembaca layar.
- Ikon UI (kembali, suara, tema, tab, hitung bersama, berikutnya, ulang)
  adalah SVG hand-coded.

## File

- `index.html` — kerangka halaman, sprite enam benda SVG, meta/OG.
- `style.css` — tema terang/gelap, tata letak responsif, animasi,
  reduced-motion.
- `app.js` — data tiga mode, i18n, Web Speech, Web Audio, render, dan
  interaksi.
- `icon.svg` — ikon 64×64; `apple-touch-icon.png` — ikon 180×180 RGB
  full-bleed dengan desain yang sama.
- `README.md` — catatan ini.

## Integrasi

Terdaftar di `apps.json` (kategori `learn`, kartu hub setelah
**Angka & Hitung**), kartu hub di `index.html`, kunci `matematikaTitle` /
`matematikaMeta` di `hub.js`, gradasi `.app.matematika` di
`hub-redesign.css`, `'matematika'` di `APP_DIRS` (`sw.js`), URL di
`sitemap.xml`. Clean URL ditangani Cloudflare (`wrangler.jsonc`). Jalankan
`node scripts/doctor.mjs` untuk memeriksa.

## Aset & lisensi

- Semua ilustrasi benda, ikon, dan ikon app adalah SVG hand-coded buatan
  sendiri; tidak ada aset pihak ketiga.
- Tidak ada data pribadi anak yang dikirim ke mana pun; semua pilihan
  tersimpan lokal di browser.
