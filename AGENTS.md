# AGENTS.md — Little Lab

Instruksi untuk agent AI mana pun yang mengerjakan proyek ini
(OpenCode/DeepSeek, Muse, dll). Dibaca di awal sesi.

## Proyek

Little Lab — app sains balita statis "dibuat untuk Besta", tanpa
library/build step/akun/iklan/skor. Hub (`index.html`) + Tata Surya
(`solar/`) + Mengenal Hewan (`hewan/`) + Alfabet (`alfabet/`) +
Huruf Hijaiyah (`hijaiyah/`) + 4 halaman orang tua
(`panduan.html`, `ketentuan.html`, `privasi.html`, `donasi.html`).
Repo publik: github.com/bluurik/littlelab (MIT), hosting Cloudflare
`https://littlelab.my.id` (foto & audio lewat CDN `cdn.littlelab.my.id`).

## Koordinasi antar-agent (WAJIB)

1. **Baca `WORKING.md` dulu** sebelum menyentuh file apa pun.
2. **Klaim file** di tabel "Sedang Berjalan" WORKING.md sebelum mulai.
   Satu file = satu agent pada satu waktu.
3. File bersama (README, index.html, app.js) diedit **targeted**
   (edit bagian yang perlu), jangan overwrite seluruh file dari
   salinan lama — agent lain mungkin baru saja mengubahnya.
4. Cek waktu modifikasi file sebelum menulis; kalau baru berubah
   (< 5 menit), tunggu / baca ulang dulu.
5. Selesai: pindahkan baris klaim ke "Selesai" di WORKING.md dengan
   ringkasan perubahan + file yang disentuh.
6. **Jangan commit/push** kecuali Fahrur bilang eksplisit. Push selalu
   dari Mac oleh Fahrur.
7. Jangan kirim data pribadi/anak ke layanan eksternal.

## Konvensi proyek

- Bahasa UI: Indonesia + English (toggle, tersimpan di localStorage
  `littlelab.lang`; tema `littlelab.theme`). Teks baru wajib dua bahasa.
- Halaman orang tua: blok `data-lang="id"` / `data-lang="en"`.
  Hub: kunci i18n di `hub.js`. Hewan: `name/info/fact/pron` per bahasa.
- Ikon: SVG hand-coded, bukan emoji (emoji hanya di info chip hewan).
- Alfabet (`alfabet/`) dan Huruf Hijaiyah (`hijaiyah/`) adalah dua
  halaman dan dua menu hub terpisah. Alfabet berisi 26 huruf A–Z
  dengan ilustrasi contoh kata SVG inline (`#art-a`–`#art-z`) dan
  warna per huruf; pasangan contoh ID/EN memakai objek yang sama
  supaya ilustrasinya konsisten. Hijaiyah berisi 28 huruf inti dengan
  grid kanan-ke-kiri (Alif di kanan atas) dan mode Metode Ummi
  `Huruf` / `Fathah` (urutan Alif–Ya; jangan menyalin materi buku Ummi
  berhak cipta). Navigasi detail Hijaiyah mengikuti RTL: panah
  kiri/swipe kiri = huruf berikutnya, panah kanan/swipe kanan =
  sebelumnya. Teks, contoh, dan panduan cara baca wajib dua bahasa.
  Speaker utama memakai bahasa aktif; di Hijaiyah, speaker Arab
  mencoba voice `ar-SA` lalu kembali ke nama Latin bila voice Arab
  tidak tersedia, dan baris fathah punya speaker sendiri dengan
  fallback bunyi pendek (`a`, `ba`, `ta`, ...).
- Foto hewan: `hewan/img/<id>.jpg`, 640×480, lisensi bebas Wikimedia
  Commons, kredit wajib dicatat di tabel `hewan/README.md`.
  **Cek visual foto sebelum pasang** — hasil pencarian Commons sering
  nyasar (hewan salah, benda, gedung). Nama hewan harus sesuai foto:
  penyu ≠ kura-kura, ikan mas ≠ ikan laut.
- Fakta anak: akurat dan awet. Hindari mitos (singa raja hutan,
  tikus suka keju) dan angka yang cepat basi (jumlah bulan planet
  raksasa). Paus/lumba-lumba/penyu bukan ikan.
- Donasi memakai QRIS Meiword (`qris-meiword.png`, merchant
  `meiword_id`) + email `info@meiword.id`. Jangan ganti tanpa
  instruksi Fahrur.
- Link eksternal yang disengaja: GitHub repo, Meiword Little
  (`meiword.id/little`), Meiword Spell (`meiword.id/spell`).
- OG/canonical mengarah ke `https://littlelab.my.id` (URL bersih tanpa
  `.html` lewat `_redirects` + `html_handling` di `wrangler.jsonc`).
  Halaman baru wajib ikut pola meta yang sama.
- Deploy Cloudflare: `_headers` mengatur header keamanan + CSP (Web
  Analytics Cloudflare diizinkan di `script-src`/`connect-src`),
  `_redirects` mengarahkan `.html`/trailing slash halaman orang tua, dan
  `.assetsignore` menyembunyikan file internal (`README.md`, `scripts/`,
  `docs/`, `templates/`, `wrangler.jsonc`); `LICENSE` tetap publik.
  Foto hewan/buah-sayur & audio ada di CDN, bukan di repo.
- PWA & offline: sudah memakai `manifest.webmanifest` + `sw.js`
  (cache lokal aset statis saat diakses via HTTP/HTTPS; tetap jalan via
  `file://` lokal tanpa service worker).
  Fase Bulan (`bulan/`) sudah dibangun 2026-12-17 atas instruksi Fahrur (8 fase, fase malam ini perkiraan sinodis).
