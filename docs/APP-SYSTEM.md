# Sistem Aplikasi Little Lab

Sistem ringan untuk menjaga katalog aplikasi tetap rapi saat jumlahnya
bertambah. Tidak ada build step, tidak ada library, tidak ada perubahan
runtime pada halaman anak.

Tujuan utamanya:

- satu daftar app yang bisa dipercaya (`apps.json`);
- satu perintah untuk memeriksa hub, i18n, service worker, dan metadata;
- satu template app baru yang sudah mengikuti standar UI/UX;
- app lama tidak dirombak sekaligus — temuan dirapikan bertahap.

## Perintah

```bash
node scripts/doctor.mjs           # laporan manusiawi
node scripts/doctor.mjs --json    # hasil JSON
node scripts/doctor.mjs --strict  # warning juga membuat exit code 1

node scripts/new-app.mjs \
  --slug contoh-app \
  --id "Contoh App" \
  --en "Sample App" \
  --category science
```

`doctor` keluar dengan kode 1 jika ada error. Warning tetap dilaporkan tetapi
tidak menggagalkan pemeriksaan biasa.

## Sumber kebenaran: `apps.json`

`apps.json` mencatat semua app, termasuk pengecualian yang disengaja:

| Field | Keterangan |
| --- | --- |
| `slug` | nama folder dan URL lokal; huruf kecil + tanda hubung |
| `kind` | `local` (folder di repo) atau `external` (kartu Meiword) |
| `category` | `science`, `learn`, atau `play` |
| `hub` | `true` jika tampil sebagai kartu di homepage |
| `cardClass` / `wide` | class kartu hub dan apakah kartu lebar |
| `titleKey` / `metaKey` | kunci teks di `hub.js` |
| `title` / `meta` | teks ID/EN yang harus sama dengan `hub.js` |
| `path` | URL lokal, mis. `/tubuh/` |
| `url` | URL eksternal untuk `kind: "external"` |
| `sw` / `sitemap` | apakah ikut precache dan sitemap |
| `notes` | alasan pengecualian |

Kategori dan label filternya ada di `categories`, misalnya `science` →
`filterScience` → `Fliter kategori` di `hub.js`.

### Pengecualian yang disengaja

- `little` dan `spell` adalah kartu eksternal ke `meiword.id`, bukan folder app.
- `cetak` adalah app lokal tetapi bukan kartu grid; tautannya ada di menu dan
  footer homepage.
- `siang-malam` memakai folder `siang-malam/`, kartu class `siang`, dan kunci
  i18n `siangTitle`/`siangMeta`.
- `bulan` memakai folder `bulan/`, kartu class `moon`, dan kunci `moonTitle`.

Jangan menghapus pengecualian ini hanya supaya pemeriksaan terlihat lebih
sederhana. Kalau ada pengecualian baru, catat di `notes` dan jelaskan di
`hub.js`/`index.html` bila perlu.

## Yang diperiksa `doctor`

**Error (harus nol):**

- `apps.json` valid: slug, kategori, path/url, titleKey, metaKey unik.
- Setiap app lokal punya folder, `index.html`, `style.css`, `app.js`,
  `icon.svg`, dan `apple-touch-icon.png`.
- Tidak ada folder app dengan `index.html` yang belum terdaftar.
- Setiap kartu hub cocok dengan app di registry: href, kategori, titleKey,
  metaKey, speakKey.
- `hub.js` punya semua kunci ID/EN dengan nilai yang sama seperti registry,
  termasuk label filter kategori.
- `sw.js` `APP_DIRS` sama dengan daftar app lokal yang `sw: true`.
- Halaman app lokal punya `<title>`, meta description, canonical, `og:title`,
  `og:description`, dan `og:url` yang sesuai origin.
- Tidak ada tautan internal `.html` di halaman HTML.

**Warning (boleh dirapikan bertahap, tetapi jangan diabaikan tanpa alasan):**

- README app belum ada.
- `prefers-reduced-motion` atau target 44px belum terdeteksi di CSS.
- `littlelab.theme` / `littlelab.lang` belum terdeteksi.
- `og:image`, `twitter:card`, `theme-color`, favicon, Apple touch icon, atau
  tautan kembali ke `/` belum ada.
- ID HTML ganda.
- Teks fallback kartu hub berbeda dari registry.
- URL app belum ada di `sitemap.xml`.

## Alur menambah app baru

1. Baca `WORKING.md`, lalu klaim file yang akan disentuh.
   Generator hanya menulis folder app baru dan `apps.json`; ia **tidak**
   menyentuh file bersama yang sedang diklaim agent lain.
2. Jalankan `node scripts/new-app.mjs ...`.
3. Ganti ikon generik `icon.svg` dan `apple-touch-icon.png` (180×180 RGB,
   full-bleed) dengan ikon app yang sama.
4. Ganti kegiatan contoh di `app.js`, `README.md`, dan teks di `index.html`.
5. Lengkapi integrasi di file bersama secara targeted:
   - `index.html`: kartu hub, `data-cat`, `data-speak-key`;
   - `hub.js`: kunci judul/meta ID/EN;
   - `sw.js`: slug di `APP_DIRS`;
   - `sitemap.xml`: URL app.
   Folder app memakai clean URL otomatis (`html_handling` di
   `wrangler.jsonc`); tidak perlu menambah redirect di `_redirects`.
6. Jalankan `node scripts/doctor.mjs` sampai 0 error.
7. Uji di browser: ID/EN, tema terang/gelap, keyboard, speaker, reduced motion,
   lebar 320/360/390/430/768/1024, dan mode offline bila memakai SW.
8. Perbarui `README.md` app, lalu pindahkan klaim di `WORKING.md` ke
   "Selesai". Jangan commit/push kecuali Fahrur meminta eksplisit.

## Standar UI/UX untuk app baru

Template `templates/app/` sudah memuat pola berikut:

- header dengan brand, tombol kembali ke `/`, suara, tema, dan bahasa;
- dua bahasa (`littlelab.lang`) dan tema (`littlelab.theme`) yang persisten;
- target sentuh minimal 44×44 px;
- fokus keyboard terlihat, `aria-label`, `aria-pressed`, `aria-live`;
- `prefers-reduced-motion` dihormati;
- ikon SVG hand-coded, bukan emoji untuk UI;
- speaker memakai bahasa aktif dan tetap berjalan tanpa Web Speech API;
- tanpa akun, iklan, skor, atau pengiriman data pribadi anak;
- URL bersih tanpa `.html`;
- meta judul, deskripsi, canonical, OG, dan Twitter;
- halaman kembali ke `/` dan bisa dibuka lewat `/slug/`.

Untuk app dengan tab atau mode, gunakan pola ARIA `tablist`/`tab`/`tabpanel`
seperti `tubuh/`. Untuk suara Arab seperti `hijaiyah/`, pertahankan fallback
bila voice `ar-SA` tidak tersedia.

Jangan menyalin teks atau aset berhak cipta. Fakta sains harus akurat dan
awet; hindari mitos dan angka yang cepat basi.

## Kondisi 22 Desember 2026

Doctor lolos untuk pemeriksaan inti: 24 entri registry (22 lokal, 2 eksternal),
23 kartu hub, dan 22 direktori SW. `buah-sayur/` adalah app pertama yang
dibuat dengan alur generator + template, lalu diisi ilustrasi dan teksnya
sendiri. Warning yang tersisa adalah pekerjaan bertahap, bukan blocker sistem:

- `laut/` belum punya `README.md`;
- `solar/` dan `cetak/` belum menunjukkan `prefers-reduced-motion` di CSS;
- `solar/`, `roket/`, dan `laut/` belum menunjukkan penyimpanan
  `littlelab.theme`.

`buah-sayur` dan `tubuh` sudah masuk `sitemap.xml`; clean URL folder app
ditangani Cloudflare lewat `html_handling` (`wrangler.jsonc`).

## Tahap berikutnya (belum dikerjakan)

- Pencarian, favorit, dan "terakhir dibuka" di hub untuk katalog yang makin
  besar.
- Token desain bersama (`design/tokens.css`) yang diadopsi bertahap oleh app
  lama.
- Integrasi otomatis kartu hub/i18n/SW setelah alur manual terbukti stabil.

Sampai tahap itu disetujui, sistem ini sengaja kecil: registry, doctor,
template, dan kebiasaan kerja yang sama untuk semua agent.
