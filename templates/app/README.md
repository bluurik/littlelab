# {{TITLE_ID}} · {{TITLE_EN}}

Template app Little Lab untuk balita. Tanpa build, tanpa library, tanpa akun,
tanpa iklan, dan tanpa skor.

## Kegiatan

- Ganti teks contoh di `app.js` (bagian `KEGIATAN`/`TEXT`) dengan kegiatan asli.
- Ganti ilustrasi generik di `icon.svg` dan `apple-touch-icon.png` dengan ikon
  app yang sama; PNG 180×180 RGB full-bleed.
- Pertahankan dua bahasa (`littlelab.lang`) dan tema (`littlelab.theme`).

## Aksesibilitas & UI/UX

- Target sentuh minimal 44×44 px.
- Tombol punya `aria-label`, status tekan memakai `aria-pressed`.
- Teks perubahan penting memakai `aria-live="polite"`.
- Animasi dihormati lewat `prefers-reduced-motion`.
- Ikon hand-coded SVG; jangan memakai emoji untuk UI.
- Speaker memakai bahasa aktif dan tetap berfungsi tanpa Web Speech API.

## Integrasi wajib

Setelah app dibuat, lengkapi semuanya sebelum dianggap selesai:

1. `apps.json` — entri app (generator biasanya sudah menambahkannya).
2. `index.html` — kartu hub + `data-cat` + `data-speak-key`.
3. `hub.js` — kunci judul, meta, dan label filter untuk ID/EN.
4. `sw.js` — slug masuk `APP_DIRS`.
5. `sitemap.xml` — URL `/{{SLUG}}/`.
6. Cloudflare — tidak perlu entri redirect untuk folder app (clean URL
   trailing slash otomatis); tambahkan ke `_redirects` hanya bila membuat
   halaman `.html` baru di root.
7. `docs/APP-SYSTEM.md` — tidak perlu diubah kecuali ada aturan baru.

Jalankan `node scripts/doctor.mjs` sampai 0 error. Warning boleh dirapikan
bertahap, tetapi jangan diabaikan tanpa alasan.

## Lisensi & aset

Semua ilustrasi harus asli atau berlisensi bebas yang kreditnya dicatat.
Jangan memakai foto/audio pihak ketiga tanpa izin dan jangan mengirim data
pribadi anak ke layanan eksternal.
