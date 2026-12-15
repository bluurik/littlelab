# Little Lab 🧪

Kumpulan simulasi sains sederhana untuk balita.
**Dibuat untuk Besta** 💛

Semua app jalan tanpa internet, tanpa iklan, tanpa skor, dan tanpa "kalah" —
cukup buka dan main.

## Isi

| Folder | App | Status |
| --- | --- | --- |
| `solar/` | Tata Surya (planet, 3D, zoom, suara ID/EN) | ✅ siap |
| `hewan/` | Mengenal Hewan (foto, nama, cara baca, speaker ID/EN, fakta; mode terang/gelap, ID/EN) | ✅ siap |
| `bulan/` | Fase Bulan | segera |

## Tema & bahasa

Hub Little Lab dan **Mengenal Hewan** punya tombol **matahari/bulan** (mode
terang/gelap) dan pilihan bahasa **ID | EN**. Ikon memakai SVG supaya tajam di
layar HP. Pilihan tersimpan di browser (`localStorage`) dengan kunci
`littlelab.theme` dan `littlelab.lang`, jadi ikut terbawa saat pindah antara hub
dan Mengenal Hewan.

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

**Tata Surya** untuk sementara tetap bertema gelap dan berbahasa Indonesia
(planet sudah memakai nama Indonesia + Inggris, dan tombol speaker ID/EN
tersedia di kartu planet).

## Cara membuka

1. Klik dua kali `index.html` → muncul halaman **Little Lab**.
2. Pilih kartu **Tata Surya** atau **Mengenal Hewan**.

Atau lewat server lokal:

```bash
cd learningbesta
python3 -m http.server 8000
# hub:           http://localhost:8000
# tata surya:    http://localhost:8000/solar/
# mengenal hewan: http://localhost:8000/hewan/
```

## Menambah app baru

1. Buat folder baru (misalnya `bulan/`) berisi `index.html`, CSS, dan JS-nya
   sendiri.
2. Buka `index.html` di root, ganti kartu "Fase Bulan" menjadi:

   ```html
   <a class="app" href="bulan/index.html">
     <div class="thumb emoji">🌗</div>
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

## Publikasi ke GitHub Pages

```bash
cd learningbesta
git init
git add .
git commit -m "Little Lab: tata surya + mengenal hewan"
git branch -M main
git remote add origin https://github.com/<username>/littlelab.git
git push -u origin main
```

Lalu di GitHub: **Settings → Pages → Branch: `main` / `(root)` → Save**.
Beberapa saat kemudian:

- Hub: `https://<username>.github.io/littlelab/`
- Tata Surya: `https://<username>.github.io/littlelab/solar/`
- Mengenal Hewan: `https://<username>.github.io/littlelab/hewan/`

## Ikon

- `icon.svg` — logo/favicon hub (labu ukur).
- `apple-touch-icon.png` — ikon 180 × 180 untuk "Tambahkan ke Layar Utama" di iOS.
- `hewan/icon.svg` dan `hewan/apple-touch-icon.png` — versi jejak kaki untuk
  Mengenal Hewan.
- Ikon navigasi (matahari/bulan, panah, tutup, kelompok hewan) ditanam sebagai
  SVG di halaman, jadi tidak perlu file gambar tambahan.

## Kredit

Dibuat untuk **Besta**.

Foto planet berasal dari NASA, ESA, dan Wikimedia Commons — daftar lengkap dan
lisensinya ada di [`solar/README.md`](solar/README.md). Foto hewan juga dari
Wikimedia Commons dengan lisensi bebas — daftar lengkapnya ada di
[`hewan/README.md`](hewan/README.md).
