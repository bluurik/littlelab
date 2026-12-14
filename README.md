# Little Lab 🧪

Kumpulan simulasi sains sederhana untuk balita.
**Dibuat untuk Besta** 💛

Semua app jalan tanpa internet, tanpa iklan, tanpa skor, dan tanpa "kalah" —
cukup buka dan main.

## Isi

| Folder | App | Status |
| --- | --- | --- |
| `solar/` | Tata Surya (planet, 3D, zoom, suara) | ✅ siap |
| `hewan/` | Mengenal Hewan (foto, nama, cara baca, fakta; mode terang/gelap, ID/EN; tanpa audio dulu) | ✅ siap |
| `bulan/` | Fase Bulan | segera |

## Tema & bahasa

Hub Little Lab dan **Mengenal Hewan** punya tombol **☀️/🌙** (mode terang/gelap)
dan pilihan bahasa **ID | EN**. Pilihan tersimpan di browser (`localStorage`)
dengan kunci `littlelab.theme` dan `littlelab.lang`, jadi ikut terbawa saat
pindah antara hub dan Mengenal Hewan.

**Tata Surya** untuk sementara tetap bertema gelap dan berbahasa Indonesia
(planet sudah memakai nama Indonesia + Inggris).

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

## Kredit

Dibuat untuk **Besta**.

Foto planet berasal dari NASA, ESA, dan Wikimedia Commons — daftar lengkap dan
lisensinya ada di [`solar/README.md`](solar/README.md). Foto hewan juga dari
Wikimedia Commons dengan lisensi bebas — daftar lengkapnya ada di
[`hewan/README.md`](hewan/README.md).
