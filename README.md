# Little Lab 🧪

Kumpulan simulasi sains sederhana untuk balita.
**Dibuat oleh Besta** 💛

Semua app jalan tanpa internet, tanpa iklan, tanpa skor, dan tanpa "kalah" —
cukup buka dan main.

## Isi

| Folder | App | Status |
| --- | --- | --- |
| `solar/` | Tata Surya (planet, 3D, zoom, suara) | ✅ siap |
| `hewan/` | Mengenal Hewan | segera |
| `bulan/` | Fase Bulan | segera |

## Cara membuka

1. Klik dua kali `index.html` → muncul halaman **Little Lab**.
2. Pilih kartu **Tata Surya**.

Atau lewat server lokal:

```bash
cd learningbesta
python3 -m http.server 8000
# hub:        http://localhost:8000
# tata surya: http://localhost:8000/solar/
```

## Menambah app baru

1. Buat folder baru (misalnya `hewan/`) berisi `index.html`, CSS, dan JS-nya
   sendiri.
2. Buka `index.html` di root, ganti salah satu kartu "Segera" menjadi:

   ```html
   <a class="app" href="hewan/index.html">
     <div class="thumb emoji">🐘</div>
     <div class="txt">
       <h2>Mengenal Hewan <small>Animals</small></h2>
       <p>Kenali hewan dari suaranya, namanya, dan fotonya.</p>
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
git commit -m "Little Lab: tata surya"
git branch -M main
git remote add origin https://github.com/<username>/littlelab.git
git push -u origin main
```

Lalu di GitHub: **Settings → Pages → Branch: `main` / `(root)` → Save**.
Beberapa saat kemudian:

- Hub: `https://<username>.github.io/littlelab/`
- Tata Surya: `https://<username>.github.io/littlelab/solar/`

## Kredit

Dibuat oleh **Besta**.

Foto planet berasal dari NASA, ESA, dan Wikimedia Commons — daftar lengkap dan
lisensinya ada di [`solar/README.md`](solar/README.md).
