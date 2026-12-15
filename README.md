# Little Lab 🧪

Kumpulan simulasi sains sederhana untuk balita.
**Dibuat untuk Besta** 💛

Semua app tanpa akun, tanpa iklan, tanpa skor, dan tanpa "kalah" —
cukup buka dan main.

Repo publik: <https://github.com/bluurik/littlelab> · Lisensi kode: GPL-3.0
(lihat [`LICENSE`](LICENSE)).

## Isi

| Folder | App | Status |
| --- | --- | --- |
| `solar/` | Tata Surya (planet, 3D, zoom, suara ID/EN) | ✅ siap |
| `hewan/` | Mengenal Hewan (49 hewan, tab Semua + 4 kelompok; foto, nama, cara baca, speaker ID/EN, fakta; mode terang/gelap, ID/EN) | ✅ siap |
| `bulan/` | Fase Bulan | segera |

### Halaman untuk orang tua

| Halaman | Isi |
| --- | --- |
| [`panduan.html`](panduan.html) | Panduan Orang Tua: cara main, ide bertanya, pengaturan suara, dan tips aman |
| [`ketentuan.html`](ketentuan.html) | Ketentuan Penggunaan |
| [`privasi.html`](privasi.html) | Kebijakan Privasi |
| [`donasi.html`](donasi.html) | Dukungan dan donasi |

Semua halaman tersedia dalam **Indonesia dan English**, punya tombol tema
terang/gelap, dan bisa dibuka langsung dari hub.

## Tema & bahasa

Hub Little Lab, **Mengenal Hewan**, dan keempat halaman orang tua punya tombol
**matahari/bulan** (mode terang/gelap) dan pilihan bahasa **ID | EN**. Ikon
memakai SVG supaya tajam di layar HP. Pilihan tersimpan di browser
(`localStorage`) dengan kunci `littlelab.theme` dan `littlelab.lang`, jadi ikut
terbawa saat pindah antara hub, app, dan halaman informasi. Halaman orang tua
memakai `pages.css`, `pages.js`, dan `theme-init.js` bersama.

## Suara pengucapan

**Tata Surya** dan **Mengenal Hewan** punya tombol **speaker** untuk mendengar
pengucapan nama dalam bahasa Indonesia dan Inggris. Tata Surya juga otomatis
membacakan penjelasan singkat saat planet diketuk. Di kartu hewan, speaker di
samping nama mengucapkan nama sesuai bahasa aktif, sedangkan speaker di baris
cara baca mengucapkan nama dari bahasa satunya.

Suara memakai **Web Speech API** (voice bawaan browser/perangkat), bukan file
MP3. Jadi tidak ada audio yang perlu diunduh dan app tetap ringan. Kualitas dan
ketersediaan voice tergantung perangkat; kalau voice Indonesia/Inggris belum
terpasang, browser memakai voice default. Panduan cara baca tetap ditampilkan
sebagai teks, jadi app tetap bisa dipakai kalau suara tidak tersedia.

## HP & tablet

Layout dibuat untuk layar sentuh: kartu besar, 2 kolom di HP dan 3 kolom di
tablet, serta popup yang mengikuti tinggi layar browser (`100dvh`). Di HP,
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
2. Pilih kartu **Tata Surya** atau **Mengenal Hewan**.

Atau lewat server lokal:

```bash
cd learningbesta
python3 -m http.server 8000
# hub:            http://localhost:8000
# tata surya:     http://localhost:8000/solar/
# mengenal hewan: http://localhost:8000/hewan/
# panduan:        http://localhost:8000/panduan.html
# ketentuan:      http://localhost:8000/ketentuan.html
# privasi:        http://localhost:8000/privasi.html
# donasi:         http://localhost:8000/donasi.html
```

## Menambah app baru

1. Buat folder baru (misalnya `bulan/`) berisi `index.html`, CSS, dan JS-nya
   sendiri.
2. Buka `index.html` di root, ganti kartu "Fase Bulan" menjadi:

   ```html
   <a class="app" href="bulan/index.html">
     <div class="thumb moon"><!-- SVG bulan: salin dari kartu "Segera" --></div>
     <div class="txt">
       <h2>Fase Bulan <small>Moon Phases</small></h2>
       <p>Lihat Bulan berubah bentuk dari malam ke malam.</p>
     </div>
     <span class="go">Buka →</span>
   </a>
   ```

3. Hapus kelas `soon` dan badge "Segera".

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

GitHub Pages (sekali saja, kalau belum aktif): di repo GitHub buka
**Settings → Pages → Branch: `main` / `(root)` → Save**. Setelah aktif,
alamatnya:

- Hub: `https://bluurik.github.io/littlelab/`
- Tata Surya: `https://bluurik.github.io/littlelab/solar/`
- Mengenal Hewan: `https://bluurik.github.io/littlelab/hewan/`
- Panduan orang tua: `https://bluurik.github.io/littlelab/panduan.html`

Catatan: belum ada manifest/service worker, jadi versi GitHub Pages butuh
internet saat dibuka. File lokal di perangkat bisa dibuka tanpa internet.

Halaman Donasi memakai QRIS Meiword (`qris-meiword.png`, merchant
`meiword_id`, nominal bebas) dan kontak email `info@meiword.id`. Hub juga
menautkan Meiword Little (`meiword.id/little`) dan Meiword Spell
(`meiword.id/spell`) di seksi orang tua.

## Ikon

- `icon.svg` — logo/favicon hub (labu ukur).
- `apple-touch-icon.png` — ikon 180 × 180 untuk "Tambahkan ke Layar Utama" di iOS.
- `hewan/icon.svg` dan `hewan/apple-touch-icon.png` — versi jejak kaki untuk
  Mengenal Hewan.
- `solar/icon.svg` dan `solar/apple-touch-icon.png` — versi planet bercincin
  untuk Tata Surya.
- Ikon navigasi (kembali, matahari/bulan, panah, tutup, putar, suara, zoom,
  kelompok hewan) ditanam sebagai SVG di halaman, jadi tidak perlu file gambar
  tambahan dan tampil tajam di semua ukuran layar.

## Kredit

Dibuat untuk **Besta** 💛

© 2026 **Little Lab**. Boleh dipakai untuk belajar dan bermain bersama anak;
mohon jangan menghapus kredit “Dibuat untuk Besta”.

Foto planet berasal dari NASA, ESA, dan Wikimedia Commons — daftar lengkap dan
lisensinya ada di [`solar/README.md`](solar/README.md). Foto hewan juga dari
Wikimedia Commons dengan lisensi bebas — daftar lengkapnya ada di
[`hewan/README.md`](hewan/README.md).

Kode Little Lab berlisensi GPL-3.0 (lihat [`LICENSE`](LICENSE)); foto-foto
tetap mengikuti lisensi masing-masing seperti tercantum di README tiap app.
