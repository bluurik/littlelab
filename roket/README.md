# Petualangan Roket · Little Lab

Versi Little Lab dari file asli Fahrur `little_lab_space_exploration.html`
(desain & permainan dipertahankan): ketuk planet, roket terbang ke sana —
Matahari + semua planet + Bulan (10 tempat: Matahari, Merkurius, Venus,
Bumi, Bulan, Mars, Jupiter, Saturnus, Uranus, Neptunus). Setiap tempat baru
memberi satu bintang koleksi; sepuluh bintang = perayaan konfeti. Nama + fakta ID/EN
dengan tombol dengar (TTS), bunyi whoosh/ding/fanfare WebAudio.

Penyesuaian dari file asli:
- Tombol "Little Lab" jadi tombol kembali pola app Tata Surya (`‹ Little Lab` → `/`).
- Gambar planet memakai foto app Tata Surya: `../solar/img/sun.webp`,
  `mercury.jpg`, `venus.jpg`, `earth.jpg`, `moon.jpg`, `mars.jpg`,
  `jupiter.jpg`, `saturn.png`, `uranus.jpg`, `neptune.jpg`.
- Semua emoji diganti ikon SVG buatan tangan.
- Tailwind CDN + Google Fonts dilepas (diblokir CSP); gaya ditulis ulang
  CSS vanilla semirip mungkin dengan desain asli.
- Bahasa mengikuti `littlelab.lang` (toggle ID/EN tersimpan), timer bermain
  `/timer.js`, reduced-motion dihormati (terbang instan, tanpa konfeti).

- Efek jarak dramatis: durasi terbang mengikuti jarak antariksa antarplanet
  (1,4 dtk tujuan dekat s.d. 3,2 dtk tujuan jauh), kamera menjauh lalu
  mendekat, roket mengecil di tengah perjalanan, garis kecepatan + jejak
  partikel rapat, getar halus saat lepas landas/mendarat, whoosh mengikuti
  durasi. Reduced-motion: semua drama dilewati, terbang instan.
