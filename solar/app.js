/* ============================================================
   Tata Surya Kecil
   Simulasi tata surya untuk balita.

   - Planet memakai foto asli (folder img/), bukan kartun.
   - Tampilan 3D: kamera bisa dimiringkan/diputar, orbit tampak
     seperti piringan.
   - Zoom: tombol +/-, roda mouse, atau cubit dua jari.
   - Ketuk planet -> foto besar + info + suara.

   Tanpa library, tanpa akun.
   ============================================================ */
'use strict';

const TAU = Math.PI * 2;
const RAD = Math.PI / 180;

/* ---------------------------------------------------------- */
/* 1. DATA PLANET                                             */
/*    photo  : foto di folder img/                            */
/*    say    : kalimat yang diucapkan                          */
/*    info   : tiga info di kartu  [emoji, teks]               */
/*    fact   : kalimat penutup                                 */
/* ---------------------------------------------------------- */
const PLANETS = [
  {
    id: 'sun', name: 'Matahari', en: 'Sun', r: 48, orbit: 0, period: 0, ang: 0,
    c1: '#fffbd8', c2: '#ffc63b', c3: '#f08a12',
    photo: 'img/sun.webp',
    say: 'Matahari adalah bintang di tengah tata surya.',
    info: [
      ['🌡️', '5.500 °C di permukaannya'],
      ['⚖️', '99,8% massa tata surya'],
      ['✨', 'Bintang, bukan planet'],
    ],
    fact: 'Matahari itu bintang. Ia sangat panas dan memberi kita cahaya.',
  },
  {
    id: 'mercury', name: 'Merkurius', en: 'Mercury', r: 12, orbit: 104, period: 6.5, ang: 0.4,
    c1: '#f1e5d8', c2: '#bda994', c3: '#7c6754',
    photo: 'img/mercury.jpg',
    say: 'Merkurius tidak punya bulan.',
    info: [
      ['🌙', 'Tidak punya bulan'],
      ['🕐', '1 tahun = 88 hari Bumi'],
      ['🌡️', '−180 °C sampai 430 °C'],
    ],
    fact: 'Merkurius adalah planet yang paling dekat dengan Matahari.',
  },
  {
    id: 'venus', name: 'Venus', en: 'Venus', r: 14, orbit: 150, period: 9.5, ang: 2.2,
    c1: '#fff6d0', c2: '#f2c46c', c3: '#b07b2c',
    photo: 'img/venus.jpg',
    say: 'Venus tidak punya bulan.',
    info: [
      ['🌙', 'Tidak punya bulan'],
      ['🌡️', 'Paling panas: 465 °C'],
      ['🕐', '1 hari = 243 hari Bumi'],
    ],
    fact: 'Venus berwarna kuning keemasan dan planet paling terang di langit.',
  },
  {
    id: 'earth', name: 'Bumi', en: 'Earth', r: 15, orbit: 230, period: 13, ang: 3.7,
    c1: '#b6ecff', c2: '#4094ea', c3: '#1a4a97',
    photo: 'img/earth.jpg',
    say: 'Bumi punya satu bulan.',
    info: [
      ['🌙', 'Punya 1 bulan'],
      ['💧', 'Ada air di permukaannya'],
      ['🕐', '1 tahun = 365 hari'],
    ],
    fact: 'Bumi adalah rumah kita. Ada laut, pohon, dan kamu di sini!',
  },
  {
    id: 'mars', name: 'Mars', en: 'Mars', r: 13, orbit: 315, period: 17, ang: 5.3,
    c1: '#ffc0a2', c2: '#e46b41', c3: '#8d3216',
    photo: 'img/mars.jpg',
    say: 'Mars punya dua bulan.',
    info: [
      ['🌙', 'Punya 2 bulan'],
      ['🏔️', 'Gunung berapi tertinggi'],
      ['🕐', '1 tahun = 687 hari Bumi'],
    ],
    fact: 'Mars berwarna merah seperti batu karang.',
  },
  {
    id: 'jupiter', name: 'Yupiter', en: 'Jupiter', r: 29, orbit: 390, period: 26, ang: 0.9,
    c1: '#ffeacb', c2: '#d99c66', c3: '#8a5629',
    photo: 'img/jupiter.jpg',
    say: 'Yupiter punya banyak sekali bulan.',
    info: [
      ['🌙', 'Punya banyak bulan'],
      ['🌀', 'Badai Bintik Merah Besar'],
      ['🕐', '1 hari hanya 10 jam'],
    ],
    fact: 'Yupiter adalah planet paling besar di tata surya.',
  },
  {
    id: 'saturn', name: 'Saturnus', en: 'Saturn', r: 40, orbit: 500, period: 34, ang: 2.9,
    c1: '#fff2d4', c2: '#e7c483', c3: '#97703a',
    photo: 'img/saturn.png',
    wide: true,   // foto lebar: cincin digambar utuh (tanpa potongan bulat)
    say: 'Saturnus punya bulan paling banyak.',
    info: [
      ['🌙', 'Bulannya paling banyak'],
      ['💍', 'Cincinnya dari batu dan es'],
      ['🕐', '1 tahun = 29 tahun Bumi'],
    ],
    fact: 'Saturnus punya cincin yang sangat indah.',
  },
  {
    id: 'uranus', name: 'Uranus', en: 'Uranus', r: 18, orbit: 585, period: 44, ang: 4.5,
    c1: '#e0fbff', c2: '#8fe4ef', c3: '#3b9cb2',
    photo: 'img/uranus.jpg',
    say: 'Uranus punya banyak bulan.',
    info: [
      ['🌙', 'Punya banyak bulan'],
      ['🔄', 'Berputar miring 98 derajat'],
      ['🌡️', 'Sangat dingin: −224 °C'],
    ],
    fact: 'Uranus berwarna biru muda seperti es.',
  },
  {
    id: 'neptune', name: 'Neptunus', en: 'Neptune', r: 17, orbit: 655, period: 54, ang: 1.3,
    c1: '#d6e2ff', c2: '#7f96ee', c3: '#3a4cae',
    photo: 'img/neptune.jpg',
    say: 'Neptunus punya enam belas bulan.',
    info: [
      ['🌙', 'Punya 16 bulan'],
      ['💨', 'Angin sampai 2.100 km/jam'],
      ['🕐', '1 tahun = 165 tahun Bumi'],
    ],
    fact: 'Neptunus paling jauh dari Matahari. Di sana sangat dingin.',
  },
];

const MOON = {
  id: 'moon', name: 'Bulan', en: 'Moon', r: 7,
  c1: '#f7f4ec', c2: '#d2cabb', c3: '#948c7d',
  photo: 'img/moon.jpg',
  say: 'Bulan adalah satelit Bumi.',
  info: [
    ['🌍', 'Satelit Bumi'],
    ['📏', 'Jaraknya 384.400 km'],
    ['🌑', 'Cahayanya dari Matahari'],
  ],
  fact: 'Bulan menemani Bumi setiap malam.',
  x: 0, y: 0,
};

const ALL_BODIES = PLANETS.concat([MOON]);
for (const b of ALL_BODIES) {
  b.x = 0;
  b.y = 0;
}
const EARTH = PLANETS.find((p) => p.id === 'earth');

/* ---------------------------------------------------------- */
/* 2. UTIL                                                    */
/* ---------------------------------------------------------- */
function rand(a, b) { return a + Math.random() * (b - a); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

/* ---------------------------------------------------------- */
/* 3. KANVAS                                                  */
/* ---------------------------------------------------------- */
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d', { alpha: false });
let W = 0;
let H = 0;
let baseScale = 1; // unit dunia -> piksel

/* planet digambar sedikit lebih besar supaya mudah dilihat anak-anak.
   Di layar HP diperbesar lagi (planet kecil sulit dikenali balita). */
let SIZE_BOOST = 1.22;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  SIZE_BOOST = W < 560 ? 1.5 : W < 820 ? 1.38 : 1.15;

  // Orbit dibuat lebih renggang, jadi skala dasar sedikit lebih kecil.
  // Hasilnya planet tidak saling menabrak di HP, tetapi tetap memenuhi layar.
  baseScale = Math.min(W * 0.00072, H * (H < 520 ? 0.0007 : 0.0009));
}
window.addEventListener('resize', resize, { passive: true });
resize();

/* ---------------------------------------------------------- */
/* 4. STATE                                                   */
/* ---------------------------------------------------------- */
const state = {
  paused: false,
  speed: 1,
  soundOn: localStorage.getItem('ts-sound') !== 'off',
  focused: null,
  t: 0,
  userZoom: 1,
  shoot: null,
  shootTimer: rand(3, 8),
};

/* ---------------------------------------------------------- */
/* 5. FOTO PLANET                                             */
/* ---------------------------------------------------------- */
for (const b of ALL_BODIES) {
  const im = new Image();
  im.src = b.photo;
  b.img = im;
}

/* ---------------------------------------------------------- */
/* 6. SUARA (Web Audio, tanpa file audio)                     */
/* ---------------------------------------------------------- */
let audioCtx = null;

function audio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function note(freq, { start = 0, dur = 0.5, type = 'sine', vol = 0.1 } = {}) {
  if (!state.soundOn) return;
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

function playMelody(body) {
  if (body.id === 'sun') {
    note(261.63, { dur: 1.1, vol: 0.08, type: 'triangle' });
    note(329.63, { start: 0.05, dur: 1.1, vol: 0.06, type: 'triangle' });
    note(392.0, { start: 0.1, dur: 1.2, vol: 0.05, type: 'triangle' });
    return;
  }
  const idx = ALL_BODIES.indexOf(body);
  const start = Math.max(0, idx) % 3;
  [0, 1, 2].forEach((n, i) => {
    note(SCALE[(start + n) % SCALE.length], {
      start: i * 0.1,
      dur: 0.42,
      type: 'triangle',
      vol: 0.075,
    });
  });
}

/* ---------------------------------------------------------- */
/* 7. SUARA MANUSIA (Web Speech API)                          */
/*    Nama planet bisa diucapkan dalam bahasa Indonesia (ID)  */
/*    dan Inggris (EN) memakai suara bawaan perangkat.         */
/* ---------------------------------------------------------- */
let voices = [];
let activeSayBtn = null;

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = window.speechSynthesis.getVoices() || [];
}
if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function clearSayState() {
  if (activeSayBtn) activeSayBtn.classList.remove('speaking');
  activeSayBtn = null;
}

function cancelSpeech() {
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
  }
  clearSayState();
}

function ensureSoundOn() {
  if (state.soundOn) return;
  state.soundOn = true;
  try { localStorage.setItem('ts-sound', 'on'); } catch (e) { /* abaikan */ }
  syncSoundButton();
}

function speak(text, lang = 'id', btn = null) {
  if (!state.soundOn || !('speechSynthesis' in window)) return;
  const tag = lang === 'en' ? 'en-US' : 'id-ID';
  const base = lang === 'en' ? 'en' : 'id';
  try {
    window.speechSynthesis.cancel();
    clearSayState();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = tag;
    utter.rate = lang === 'en' ? 0.9 : 0.95;
    utter.pitch = lang === 'en' ? 1.02 : 1.12;

    const norm = (v) => String(v.lang || '').replace('_', '-').toLowerCase();
    const v = voices.find((x) => norm(x) === tag) ||
      voices.find((x) => norm(x).startsWith(base + '-')) ||
      voices.find((x) => norm(x).startsWith(base));
    if (v) utter.voice = v;

    if (btn) {
      activeSayBtn = btn;
      btn.classList.add('speaking');
    }
    const done = () => {
      if (activeSayBtn === btn) clearSayState();
    };
    utter.onend = done;
    utter.onerror = done;

    window.speechSynthesis.speak(utter);
  } catch (err) {
    clearSayState();
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) cancelSpeech();
});

/* ---------------------------------------------------------- */
/* 8. KAMERA 3D                                               */
/*    Dunia: x-y adalah bidang orbit, z = atas (tipis).        */
/*    pitch 90° = lihat dari atas (2D), kecil = melihat miring */
/* ---------------------------------------------------------- */
const CAM_DIST = 1352;
const CAM_PITCH_3D = 56 * RAD;
const CAM_PITCH_2D = 90 * RAD;
const CAM_PITCH_MIN = 14 * RAD;
const CAM_ZOOM_MIN = 0.5;
const CAM_ZOOM_MAX = 9;

/* Di layar sempit, bidang orbit dibuat lebih tegak. Selain membuat
   ruang antarplanet lebih lega, planet tidak saling menutup saat
   berada di atas/bawah orbit. Di layar lebar tetap miring dramatis. */
function defaultPitch() {
  if (W < 560) return 68 * RAD;
  if (W < 820) return 62 * RAD;
  return CAM_PITCH_3D;
}

const cam = {
  yaw: 0,
  pitch: defaultPitch(),
  zoom: 1,
  lookX: 0,
  lookY: 0,
  lift: 0,
  tYaw: 0,
  tPitch: defaultPitch(),
  tZoom: 1,
  tLookX: 0,
  tLookY: 0,
  tLift: 0,
};

/* ubah titik dunia -> layar (dengan perspektif) */
function project(x, y, z = 0) {
  const ax = x - cam.lookX;
  const ay = y - cam.lookY;

  /* putar sekeliling sumbu z */
  const cy = Math.cos(cam.yaw);
  const sy = Math.sin(cam.yaw);
  const x1 = ax * cy + ay * sy;
  const y1 = -ax * sy + ay * cy;

  /* miringkan kamera */
  const sp = Math.sin(cam.pitch);
  const cp = Math.cos(cam.pitch);
  const sxw = x1;
  const syw = y1 * sp - z * cp;
  const depth = CAM_DIST + y1 * cp + z * sp;

  const k = (cam.zoom * CAM_DIST * baseScale) / depth;
  return {
    x: W / 2 + sxw * k,
    y: H / 2 - cam.lift - syw * k,
    k,
    depth,
  };
}

function focusZoom(body) {
  const target = Math.min(W, H) * 0.135;
  /* foto lebar: ukur dari badan planetnya, bukan dari ujung cincin */
  const rr = body.wide ? body.r * 0.44 : body.r;
  return clamp(target / Math.max(1, rr * SIZE_BOOST * baseScale), 1.5, 26);
}

/* ---------------------------------------------------------- */
/* 9. LOGIKA                                                  */
/* ---------------------------------------------------------- */
const sparkles = [];

function update(dt) {
  if (!state.paused) state.t += dt * state.speed;

  /* posisi planet (bidang x-y) */
  for (const p of PLANETS) {
    if (p.orbit > 0) {
      const a = p.ang + (TAU / p.period) * state.t;
      p.x = Math.cos(a) * p.orbit;
      p.y = Math.sin(a) * p.orbit;
    }
  }

  /* bulan mengelilingi Bumi (orbitnya tetap jauh di dalam orbit Mars) */
  const ma = state.t * 1.25 + 0.7;
  MOON.x = EARTH.x + Math.cos(ma) * 42;
  MOON.y = EARTH.y + Math.sin(ma) * 42;

  /* target kamera */
  const f = state.focused;
  if (f) {
    cam.tLookX = f.x;
    cam.tLookY = f.y;
    cam.tZoom = clamp(focusZoom(f) * state.userZoom, 0.2, 40);
    /* layar mendatar: planet dinaikkan tinggi supaya tidak tertutup kartu */
    cam.tLift = H < 520 ? H * 0.34 : H * 0.12;
  } else {
    cam.tLookX = 0;
    cam.tLookY = 0;
    cam.tZoom = state.userZoom;
    /* layar mendatar: beri ruang untuk tombol di bawah */
    cam.tLift = H < 520 ? H * 0.09 : 0;
  }

  const k = 1 - Math.exp(-dt * 5);
  cam.yaw += (cam.tYaw - cam.yaw) * k;
  cam.pitch += (cam.tPitch - cam.pitch) * k;
  cam.zoom += (cam.tZoom - cam.zoom) * k;
  cam.lookX += (cam.tLookX - cam.lookX) * k;
  cam.lookY += (cam.tLookY - cam.lookY) * k;
  cam.lift += (cam.tLift - cam.lift) * k;

  /* bintang jatuh */
  state.shootTimer -= dt;
  if (!state.shoot && state.shootTimer <= 0) {
    state.shoot = {
      x: rand(W * 0.15, W),
      y: rand(0, H * 0.45),
      vx: rand(-300, -150),
      vy: rand(140, 300),
      life: 1.1,
    };
    state.shootTimer = rand(7, 16);
  }
  if (state.shoot) {
    state.shoot.x += state.shoot.vx * dt;
    state.shoot.y += state.shoot.vy * dt;
    state.shoot.life -= dt;
    if (state.shoot.life <= 0) state.shoot = null;
  }

  /* kelip */
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const sp = sparkles[i];
    sp.life -= dt;
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.vy += 70 * dt;
    if (sp.life <= 0) sparkles.splice(i, 1);
  }

  sync3DButton();
}

/* Planet yang diketuk. Di layar sentuh area ketuk dibuat besar
   (52 px) supaya balita tidak perlu tepat mengenai planet kecil.
   Kalau beberapa area bertumpuk, dipilih planet yang permukaannya
   paling dekat dengan jari. Jadi Bulan yang kecil tetap bisa dipilih
   walaupun jari mendarat dekat Bumi. */
function pickAt(px, py, pointerType = 'mouse') {
  let best = null;
  const touch = pointerType !== 'mouse';
  for (const b of ALL_BODIES) {
    const pr = project(b.x, b.y, 0);
    const R = Math.max(2, b.r * SIZE_BOOST * pr.k);
    const hit = Math.max(R * (touch ? 2.2 : 1.45), touch ? 52 : 30);
    const d = Math.hypot(px - pr.x, py - pr.y);
    if (d <= hit) {
      const score = d - R;
      if (!best || score < best.score) best = { body: b, score, d };
    }
  }
  return best ? best.body : null;
}

function spawnSparkle(x, y) {
  for (let i = 0; i < 7; i++) {
    const a = rand(0, TAU);
    const sp = rand(40, 150);
    sparkles.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 20,
      life: rand(0.45, 0.9),
      r: rand(1.4, 3.2),
    });
  }
}

/* ---------------------------------------------------------- */
/* 10. LANGIT                                                 */
/* ---------------------------------------------------------- */
const STARS = Array.from({ length: 170 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: rand(0.4, 1.7),
  ph: rand(0, TAU),
  sp: rand(0.5, 2.0),
}));

function paintSky(t) {
  ctx.fillStyle = '#05081a';
  ctx.fillRect(0, 0, W, H);

  const g1 = ctx.createRadialGradient(W * 0.16, H * 0.12, 0, W * 0.16, H * 0.12, Math.max(W, H) * 0.95);
  g1.addColorStop(0, 'rgba(62,52,150,0.34)');
  g1.addColorStop(1, 'rgba(5,8,26,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(W * 0.88, H * 0.85, 0, W * 0.88, H * 0.85, Math.max(W, H) * 0.8);
  g2.addColorStop(0, 'rgba(24,96,140,0.28)');
  g2.addColorStop(1, 'rgba(5,8,26,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  for (const st of STARS) {
    ctx.globalAlpha = 0.18 + 0.62 * (0.5 + 0.5 * Math.sin(t * st.sp + st.ph));
    ctx.fillStyle = st.r > 1.25 ? '#ffffff' : '#cfe0ff';
    ctx.beginPath();
    ctx.arc(st.x * W, st.y * H, st.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  if (state.shoot) {
    const sh = state.shoot;
    const g = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 0.18, sh.y - sh.vy * 0.18);
    g.addColorStop(0, `rgba(255,255,255,${Math.min(1, sh.life)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y);
    ctx.lineTo(sh.x - sh.vx * 0.18, sh.y - sh.vy * 0.18);
    ctx.stroke();
  }
}

function paintSparkles() {
  for (const sp of sparkles) {
    const a = Math.max(0, Math.min(1, sp.life / 0.7));
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#fff6c8';
    ctx.lineWidth = Math.max(1, sp.r * 0.8);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sp.x - sp.r * 1.6, sp.y);
    ctx.lineTo(sp.x + sp.r * 1.6, sp.y);
    ctx.moveTo(sp.x, sp.y - sp.r * 1.6);
    ctx.lineTo(sp.x, sp.y + sp.r * 1.6);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/* ---------------------------------------------------------- */
/* 11. MENGGAMBAR PLANET (FOTO)                               */
/* ---------------------------------------------------------- */
function drawBody(body, pr) {
  const R = Math.max(1.6, body.r * SIZE_BOOST * pr.k);
  const isSun = body.id === 'sun';

  if (isSun) {
    const g = ctx.createRadialGradient(pr.x, pr.y, R * 0.55, pr.x, pr.y, R * 2.8);
    g.addColorStop(0, 'rgba(255,196,64,0.40)');
    g.addColorStop(0.45, 'rgba(255,150,40,0.13)');
    g.addColorStop(1, 'rgba(255,140,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, R * 2.8, 0, TAU);
    ctx.fill();
  }

  /* planet jauh sedikit diredupkan -> terasa kedalamannya */
  const far = clamp((pr.depth - CAM_DIST) / 700, -1, 1);
  const alpha = 1 - Math.max(0, far) * 0.32;
  const img = body.img;
  const ready = img && img.complete && img.naturalWidth;

  /* foto lebar (Saturnus): seluruh cincin digambar, tanpa potongan bulat */
  if (body.wide) {
    ctx.save();
    ctx.globalAlpha = alpha;
    if (ready) {
      const w = R * 2;
      const h = w * (img.naturalHeight / img.naturalWidth);
      ctx.drawImage(img, pr.x - w / 2, pr.y - h / 2, w, h);
    } else {
      ctx.fillStyle = body.c2;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, R * 0.45, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = body.c2;
      ctx.lineWidth = Math.max(1, R * 0.08);
      ctx.beginPath();
      ctx.ellipse(pr.x, pr.y, R * 0.92, R * 0.26, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(pr.x, pr.y, R, 0, TAU);
  ctx.clip();

  if (ready) {
    /* matahari di-zoom sedikit supaya tepi gelap fotonya tidak jadi cincin */
    const z = isSun ? 1.09 : 1;
    const s = Math.max((R * 2) / img.naturalWidth, (R * 2) / img.naturalHeight) * z;
    const iw = img.naturalWidth * s;
    const ih = img.naturalHeight * s;
    ctx.drawImage(img, pr.x - iw / 2, pr.y - ih / 2, iw, ih);
  } else {
    const g = ctx.createRadialGradient(pr.x - R * 0.3, pr.y - R * 0.35, R * 0.1, pr.x, pr.y, R * 1.1);
    g.addColorStop(0, body.c1);
    g.addColorStop(0.6, body.c2);
    g.addColorStop(1, body.c3);
    ctx.fillStyle = g;
    ctx.fillRect(pr.x - R, pr.y - R, R * 2, R * 2);
  }

  /* bayangan tepi -> terlihat bulat seperti bola */
  const sh = ctx.createRadialGradient(
    pr.x - R * 0.34, pr.y - R * 0.38, R * 0.15,
    pr.x + R * 0.06, pr.y + R * 0.10, R * 1.08
  );
  if (isSun) {
    sh.addColorStop(0, 'rgba(255,255,225,0.20)');
    sh.addColorStop(0.7, 'rgba(255,200,80,0)');
    sh.addColorStop(1, 'rgba(255,130,0,0.16)');
  } else {
    sh.addColorStop(0, 'rgba(255,255,255,0.10)');
    sh.addColorStop(0.62, 'rgba(255,255,255,0)');
    sh.addColorStop(1, 'rgba(0,0,0,0.42)');
  }
  ctx.fillStyle = sh;
  ctx.fillRect(pr.x - R, pr.y - R, R * 2, R * 2);
  ctx.restore();

  if (R > 4) {
    ctx.save();
    ctx.globalAlpha = alpha * 0.65;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = Math.max(0.6, R * 0.016);
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, R, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
}

function drawOrbits() {
  const alpha = state.focused ? 0.05 : 0.13;
  ctx.strokeStyle = `rgba(150,190,255,${alpha})`;
  ctx.lineWidth = 1;
  for (const p of PLANETS) {
    if (!p.orbit) continue;
    ctx.beginPath();
    for (let i = 0; i <= 84; i++) {
      const a = (i / 84) * TAU;
      const pr = project(Math.cos(a) * p.orbit, Math.sin(a) * p.orbit, 0);
      if (i === 0) ctx.moveTo(pr.x, pr.y);
      else ctx.lineTo(pr.x, pr.y);
    }
    ctx.stroke();
  }
}

function draw() {
  const t = performance.now() / 1000;
  paintSky(t);

  if (cam.zoom < 7) drawOrbits();

  const items = ALL_BODIES.map((b) => ({ b, pr: project(b.x, b.y, 0) }));
  items.sort((p, q) => q.pr.depth - p.pr.depth); // yang jauh dulu
  for (const it of items) drawBody(it.b, it.pr);

  paintSparkles();
}

/* ---------------------------------------------------------- */
/* 12. LOOP                                                   */
/* ---------------------------------------------------------- */
let last = performance.now();

function loop(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------------------------------------------------------- */
/* 13. ELEMEN                                                 */
/* ---------------------------------------------------------- */
const hint = document.getElementById('hint');
try {
  if (localStorage.getItem('littlelab.lang') === 'en') {
    hint.textContent = 'Tap a planet to hear its name';
    var ch = document.getElementById('cardHint');
    if (ch) ch.textContent = 'tap anywhere to go back';
  }
} catch (e) {}
const card = document.getElementById('card');
const cardName = document.getElementById('cardName');
const cardEn = document.getElementById('cardEn');
const cardFact = document.getElementById('cardFact');
const cardPhoto = document.getElementById('cardPhoto');
const cardImg = document.getElementById('cardImg');
const cardChips = document.getElementById('cardChips');
const sayId = document.getElementById('sayId');
const sayEn = document.getElementById('sayEn');
const btnPause = document.getElementById('btnPause');
const btnSpeed = document.getElementById('btnSpeed');
const btnSound = document.getElementById('btnSound');
const btnReset = document.getElementById('btnReset');
const btnZoomIn = document.getElementById('btnZoomIn');
const btnZoomOut = document.getElementById('btnZoomOut');
const btn3d = document.getElementById('btn3d');

/* Mengetuk planet di bagian bawah layar bisa memunculkan kartu tepat
   di bawah jari. Browser lalu mengirim click “hantu” ke kartu itu.
   Waktu buka dipakai untuk mengabaikan click yang datang terlalu cepat. */
let cardOpenedAt = 0;

cardImg.addEventListener('load', () => cardImg.classList.add('loaded'));
cardImg.addEventListener('error', () => {
  cardPhoto.hidden = true;
});

/* ---------------------------------------------------------- */
/* 14. KARTU PLANET                                           */
/* ---------------------------------------------------------- */
function focusBody(body) {
  state.focused = body;

  cardName.textContent = body.name;
  cardEn.textContent = body.en ? '(' + body.en + ')' : '';
  cardFact.textContent = body.fact;

  const idLabel = 'Dengarkan "' + body.name + '" dalam bahasa Indonesia';
  const enLabel = 'Dengarkan "' + (body.en || body.name) + '" dalam bahasa Inggris';
  sayId.setAttribute('aria-label', idLabel);
  sayId.title = idLabel;
  sayEn.setAttribute('aria-label', enLabel);
  sayEn.title = enLabel;

  cardChips.textContent = '';
  for (const [icon, text] of body.info) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    const ic = document.createElement('span');
    ic.className = 'chip-icon';
    ic.textContent = icon;
    chip.append(ic, document.createTextNode(' ' + text));
    cardChips.append(chip);
  }

  cardPhoto.hidden = false;
  cardImg.classList.remove('loaded');
  cardImg.classList.toggle('wide', !!body.wide);
  cardImg.alt = 'Foto ' + body.name;
  cardImg.src = body.photo;
  if (cardImg.complete && cardImg.naturalWidth > 0) {
    cardImg.classList.add('loaded');
  }

  card.classList.add('show');
  cardOpenedAt = performance.now();
  hint.hidden = true;

  playMelody(body);
  speak(body.name + '. ' + (body.say ? body.say + ' ' : '') + body.fact);
}

function unfocus() {
  state.focused = null;
  card.classList.remove('show');
  cancelSpeech();
}

/* kartu boleh diketuk untuk menutup, dan bisa digeser kalau isinya panjang */
document.getElementById('cardClose').addEventListener('click', (e) => {
  e.stopPropagation();
  if (state.focused) { unfocus(); note(392, { dur: 0.3, vol: 0.05 }); }
});
card.addEventListener('click', (e) => {
  // jangan tutup kartu saat orang tua menekan tombol speaker
  if (e.target?.closest?.('.say-btn')) return;
  // abaikan click hantu yang muncul tepat setelah kartu dibuka
  if (performance.now() - cardOpenedAt < 420) return;
  if (state.focused) {
    unfocus();
    note(392, { dur: 0.3, vol: 0.05 });
  }
});

/* tombol speaker nama planet: ID dan EN */
function sayPlanetName(langCode, btn) {
  if (!state.focused) return;
  ensureSoundOn();
  if (langCode === 'en') speak(state.focused.en || state.focused.name, 'en', btn);
  else speak(state.focused.name, 'id', btn);
}

sayId.addEventListener('click', (e) => {
  e?.stopPropagation?.();
  sayPlanetName('id', sayId);
});
sayEn.addEventListener('click', (e) => {
  e?.stopPropagation?.();
  sayPlanetName('en', sayEn);
});

function handleTap(x, y, pointerType = 'mouse') {
  hint.hidden = true;
  const hit = pickAt(x, y, pointerType);

  if (hit) {
    focusBody(hit);
  } else if (state.focused) {
    unfocus();
    note(392, { dur: 0.3, vol: 0.05 });
  } else {
    spawnSparkle(x, y);
    note(rand(1046, 1568), { dur: 0.28, vol: 0.055 });
  }
}

/* ---------------------------------------------------------- */
/* 15. INTERAKSI: ketuk, geser untuk memutar, cubit untuk zoom */
/* ---------------------------------------------------------- */
const pointers = new Map();
let drag = null;
let pinch = null;

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* diabaikan */ }

  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (pointers.size === 1) {
    drag = {
      id: e.pointerId,
      type: e.pointerType || 'mouse',
      x: e.clientX,
      y: e.clientY,
      yaw0: cam.tYaw,
      pitch0: cam.tPitch,
      moved: false,
    };
    pinch = null;
  } else if (pointers.size === 2) {
    drag = null;
    const [a, b] = [...pointers.values()];
    pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, zoom0: state.userZoom };
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) {
    if (e.pointerType === 'mouse') {
      canvas.style.cursor = pickAt(e.clientX, e.clientY, 'mouse') ? 'pointer' : 'grab';
    }
    return;
  }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (pointers.size >= 2 && pinch) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    state.userZoom = clamp((pinch.zoom0 * d) / pinch.d0, CAM_ZOOM_MIN, CAM_ZOOM_MAX);
    return;
  }

  if (drag && drag.id === e.pointerId) {
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    // Jari anak sering bergeser sedikit saat mengetuk; beri toleransi lebih besar.
    const slop = drag.type === 'mouse' ? 9 : 14;
    if (!drag.moved && Math.hypot(dx, dy) > slop) {
      drag.moved = true;
      canvas.style.cursor = 'grabbing';
      hint.hidden = true;
    }
    if (drag.moved) {
      cam.tYaw = drag.yaw0 + dx * 0.006;
      cam.tPitch = clamp(drag.pitch0 - dy * 0.005, CAM_PITCH_MIN, CAM_PITCH_2D);
    }
  }
});

function endPointer(e, cancelled) {
  const wasDrag = !!(drag && drag.id === e.pointerId && drag.moved);
  pointers.delete(e.pointerId);

  if (pointers.size < 2) pinch = null;

  if (pointers.size === 0) {
    if (!cancelled && drag && drag.id === e.pointerId && !wasDrag) {
      handleTap(e.clientX, e.clientY, drag.type);
    }
    drag = null;
    canvas.style.cursor = 'grab';
  }
}

canvas.addEventListener('pointerup', (e) => endPointer(e, false));
canvas.addEventListener('pointercancel', (e) => endPointer(e, true));
canvas.addEventListener('pointerleave', (e) => {
  if (e.pointerType === 'mouse' && pointers.size === 0) canvas.style.cursor = 'grab';
});

/* roda mouse / trackpad */
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  state.userZoom = clamp(state.userZoom * Math.exp(-e.deltaY * 0.0015), CAM_ZOOM_MIN, CAM_ZOOM_MAX);
}, { passive: false });

/* Safari: cegah zoom dua jari bawaan */
document.addEventListener('gesturestart', (e) => e.preventDefault());

/* ---------------------------------------------------------- */
/* 16. TOMBOL                                                 */
/* ---------------------------------------------------------- */
function syncPauseButton() {
  btnPause.classList.toggle('paused', state.paused);
  btnPause.setAttribute('aria-label', state.paused ? 'Lanjutkan animasi' : 'Jeda animasi');
}

btnPause.addEventListener('click', () => {
  state.paused = !state.paused;
  syncPauseButton();
  note(state.paused ? 330 : 494, { dur: 0.22, vol: 0.05 });
});
syncPauseButton();

const SPEEDS = [0.4, 1, 2.2];
const SPEED_LABELS = ['0.4×', '1×', '2×'];
let speedIndex = 1;
btnSpeed.addEventListener('click', () => {
  speedIndex = (speedIndex + 1) % SPEEDS.length;
  state.speed = SPEEDS[speedIndex];
  btnSpeed.textContent = SPEED_LABELS[speedIndex];
  btnSpeed.setAttribute('aria-label', 'Kecepatan ' + SPEED_LABELS[speedIndex]);
  note(550 + speedIndex * 90, { dur: 0.2, vol: 0.05 });
});

function syncSoundButton() {
  btnSound.classList.toggle('muted', !state.soundOn);
  btnSound.setAttribute('aria-label', state.soundOn ? 'Matikan suara' : 'Nyalakan suara');
  btnSound.setAttribute('title', state.soundOn ? 'Matikan suara' : 'Nyalakan suara');
}
syncSoundButton();

btnSound.addEventListener('click', () => {
  state.soundOn = !state.soundOn;
  localStorage.setItem('ts-sound', state.soundOn ? 'on' : 'off');
  if (!state.soundOn) cancelSpeech();
  syncSoundButton();
  if (state.soundOn) note(660, { dur: 0.25, vol: 0.07, type: 'triangle' });
});

btnReset.addEventListener('click', () => {
  unfocus();
  state.userZoom = 1;
  cam.tYaw = 0;
  cam.tPitch = defaultPitch();
  note(523.25, { dur: 0.25, vol: 0.05 });
});

btnZoomIn.addEventListener('click', () => {
  state.userZoom = clamp(state.userZoom * 1.4, CAM_ZOOM_MIN, CAM_ZOOM_MAX);
  note(700, { dur: 0.16, vol: 0.045 });
});

btnZoomOut.addEventListener('click', () => {
  state.userZoom = clamp(state.userZoom / 1.4, CAM_ZOOM_MIN, CAM_ZOOM_MAX);
  note(520, { dur: 0.16, vol: 0.045 });
});

/* aktif = sedang miring (3D). Tombol menyalakan/mematikan. */
let ui3d = null;
function sync3DButton() {
  const on = cam.tPitch < 78 * RAD;
  if (on !== ui3d) {
    ui3d = on;
    btn3d.classList.toggle('on', on);
    btn3d.setAttribute('aria-pressed', String(on));
  }
}

btn3d.addEventListener('click', () => {
  const goingFlat = cam.tPitch > 78 * RAD;
  cam.tPitch = goingFlat ? defaultPitch() : CAM_PITCH_2D;
  note(goingFlat ? 600 : 420, { dur: 0.22, vol: 0.05 });
});

/* papan tombol (untuk orang tua) */
window.addEventListener('keydown', (e) => {
  // biarkan Space mengaktifkan tombol yang sedang fokus (mis. speaker),
  // jangan dipakai untuk pause.
  const onControl = e.target?.closest?.('button, a, input, select, textarea');
  if (e.code === 'Space' && !onControl) {
    e.preventDefault();
    btnPause.click();
  } else if (e.code === 'Escape') {
    unfocus();
  } else if (e.key === '+' || e.key === '=') {
    btnZoomIn.click();
  } else if (e.key === '-' || e.key === '_') {
    btnZoomOut.click();
  } else if (e.key === 'v' || e.key === 'V') {
    btn3d.click();
  }
});
