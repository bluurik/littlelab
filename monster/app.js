/* ============================================================
   Pabrik Monster Ajaib · Little Lab
   Rakit monster lucu (warna, tubuh, mata, mulut, aksesori),
   acak, hidupkan, lalu gelitik, beri makan, lompat, menari,
   dan main bola sampai monster kenyang. Terinspirasi
   little_lab_pabrik_monster_ajaib.html, diadaptasi ke sistem
   Little Lab: SVG inline, ID/EN, tema terang/gelap, Web Audio
   lembut, keyboard/ARIA, reduced-motion, tanpa skor, tanpa
   library.

   Tersimpan di localStorage:
   - littlelab.lang  : 'id' | 'en'
   - littlelab.theme : 'light' | 'dark'
   - littlelab.sound : 'on' | 'off'

   Dibuat untuk Besta.
   ============================================================ */
'use strict';

(function () {
  /* ---------------------------------------------------------- */
  /* 1. TEKS DUA BAHASA                                         */
  /* ---------------------------------------------------------- */
  const TEXT = {
    id: {
      docTitle: 'Pabrik Monster Ajaib · Little Lab',
      metaDesc: 'Pabrik Monster Ajaib: rakit monster lucu dari warna, tubuh, mata, mulut, dan aksesori, lalu hidupkan dan ajak bermain. Gratis, tanpa iklan, tanpa akun, tanpa skor.',
      brand: 'Pabrik Monster Ajaib',
      h1: 'Pabrik Monster Ajaib · Magic Monster Factory',
      lead: 'Rakit monster lucumu, lalu hidupkan dan ajak bermain!',
      backLabel: 'Kembali ke Little Lab',
      resetLabel: 'Kembalikan monster ke awal',
      langLabel: 'Bahasa',
      soundOn: 'Matikan suara',
      soundOff: 'Nyalakan suara',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      stageLabel: 'Panggung monster',
      builderLabel: 'Perakit monster',
      playLabel: 'Ajak monster bermain',
      tabsLabel: 'Bagian monster',
      tabColor: 'Warna',
      tabBody: 'Tubuh',
      tabEyes: 'Mata',
      tabMouth: 'Mulut',
      tabAcc: 'Aksesoris',
      random: 'Acak',
      life: 'Hidupkan!',
      playHint: 'Ketuk monster untuk menggelitik, atau pilih kegiatan di bawah.',
      feed: 'Beri Makan',
      fullBtn: 'Kenyang',
      jump: 'Lompat',
      dance: 'Menari',
      ball: 'Main Bola',
      tummyLabel: 'Perut',
      tummyAria: 'Tingkat kenyang',
      edit: 'Rakit Ulang',
      parentTitle: 'Catatan untuk orang tua',
      parentNote: 'Pabrik Monster Ajaib adalah permainan imajinasi: anak memilih warna, bentuk tubuh, mata, mulut, dan aksesori untuk merakit monster lucu, lalu mengajaknya bermain (gelitik, beri makan, lompat, menari, main bola). Setelah tiga camilan monster kenyang; ajak bergerak lagi agar lapar. Tidak ada skor, jawaban benar atau salah, maupun data yang dikirim. Semua efek suara dibuat lokal di perangkat dengan Web Audio; pilihan bahasa, tema, dan suara tersimpan di browser.',
      buildHint: 'Rakit monster lucumu!',
      aliveHint: 'Yeay! Ketuk monsternya untuk menggelitik!',
      giggleHint: 'Hihihi! Geli sekali!',
      feedHint: 'Nyam-nyam! Enak sekali!',
      fullHint: 'Kenyang! Perutnya penuh. Coba kegiatan lain dulu!',
      jumpHint: 'Horee! Lompat tinggi!',
      danceHint: 'Lalala! Asyik menari bersama!',
      ballHint: 'Bola melambung! Hore!',
      randomHint: 'Monster baru siap!',
      monsterTap: 'Ketuk monster untuk mendengar suara',
      monsterTickle: 'Gelitik monster'
    },
    en: {
      docTitle: 'Magic Monster Factory · Little Lab',
      metaDesc: 'Magic Monster Factory: build a cute monster from colors, body shapes, eyes, mouths, and extras, bring it to life, and play. Free, no ads, no accounts, no score.',
      brand: 'Magic Monster Factory',
      h1: 'Magic Monster Factory · Pabrik Monster Ajaib',
      lead: 'Build your cute monster, bring it to life, and play together!',
      backLabel: 'Back to Little Lab',
      resetLabel: 'Reset monster to the start',
      langLabel: 'Language',
      soundOn: 'Turn sound off',
      soundOff: 'Turn sound on',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      stageLabel: 'Monster stage',
      builderLabel: 'Monster builder',
      playLabel: 'Play with your monster',
      tabsLabel: 'Monster parts',
      tabColor: 'Color',
      tabBody: 'Body',
      tabEyes: 'Eyes',
      tabMouth: 'Mouth',
      tabAcc: 'Extras',
      random: 'Random',
      life: 'Bring to Life!',
      playHint: 'Tap the monster to tickle it, or pick an activity below.',
      feed: 'Feed',
      fullBtn: 'Full',
      jump: 'Jump',
      dance: 'Dance',
      ball: 'Play Ball',
      tummyLabel: 'Tummy',
      tummyAria: 'Fullness level',
      edit: 'Edit Again',
      parentTitle: 'Note for parents',
      parentNote: 'Magic Monster Factory is imaginative play: children choose colors, body shapes, eyes, mouths, and extras to build a cute monster, then play with it (tickle, feed, jump, dance, play ball). After three snacks the monster is full; move around to make room for more. There is no score, no right or wrong answer, and no data sent anywhere. All sound effects are made locally on the device with Web Audio; language, theme, and sound choices are saved in the browser.',
      buildHint: 'Build your cute monster!',
      aliveHint: 'Yay! Tap your monster to tickle it!',
      giggleHint: 'Hehehe! That tickles!',
      feedHint: 'Yum-yum! So tasty!',
      fullHint: 'Full! Tummy is full. Try another activity first!',
      jumpHint: 'Wheee! Big jump!',
      danceHint: 'La-la-la! Dancing together is fun!',
      ballHint: 'Ball is bouncing! Hooray!',
      randomHint: 'A new monster is ready!',
      monsterTap: 'Tap the monster for a sound',
      monsterTickle: 'Tickle the monster'
    }
  };

  /* ---------------------------------------------------------- */
  /* 2. DATA MONSTER                                            */
  /* ---------------------------------------------------------- */
  const COLORS = [
    { id: 'mint', hex: '#4ade80', stroke: '#15803d', glow: 'rgba(74, 222, 128, 0.32)', name: { id: 'Mint', en: 'Mint' } },
    { id: 'sky', hex: '#38bdf8', stroke: '#0369a1', glow: 'rgba(56, 189, 248, 0.32)', name: { id: 'Biru', en: 'Sky' } },
    { id: 'berry', hex: '#fb7185', stroke: '#be123c', glow: 'rgba(251, 113, 133, 0.32)', name: { id: 'Pink', en: 'Berry' } },
    { id: 'sunny', hex: '#fde047', stroke: '#a16207', glow: 'rgba(253, 224, 71, 0.32)', name: { id: 'Kuning', en: 'Sunny' } },
    { id: 'lavender', hex: '#c084fc', stroke: '#7e22ce', glow: 'rgba(192, 132, 252, 0.32)', name: { id: 'Ungu', en: 'Lavender' } }
  ];

  const BODIES = [
    { id: 'round', name: { id: 'Bulat', en: 'Round' } },
    { id: 'square', name: { id: 'Kotak', en: 'Square' } },
    { id: 'fluffy', name: { id: 'Awan', en: 'Fluffy' } }
  ];

  const EYES = [
    { id: '1', name: { id: '1 Mata', en: '1 Eye' } },
    { id: '2', name: { id: '2 Mata', en: '2 Eyes' } },
    { id: '3', name: { id: '3 Mata', en: '3 Eyes' } }
  ];

  const MOUTHS = [
    { id: 'smile', name: { id: 'Senyum', en: 'Smile' } },
    { id: 'tooth', name: { id: 'Gigi Lucu', en: 'Silly Tooth' } },
    { id: 'wow', name: { id: 'Kaget O', en: 'Oh!' } },
    { id: 'tongue', name: { id: 'Melet', en: 'Cheeky' } },
    { id: 'laugh', name: { id: 'Tertawa', en: 'Big Laugh' } },
    { id: 'whistle', name: { id: 'Bersiul', en: 'Whistle' } },
    { id: 'cat', name: { id: 'Kucing', en: 'Cat Smile' } },
    { id: 'mustache', name: { id: 'Kumis Lucu', en: 'Mustache' } }
  ];

  const ACCESSORIES = [
    { id: 'none', name: { id: 'Polos', en: 'None' } },
    { id: 'horns', name: { id: 'Tanduk', en: 'Horns' } },
    { id: 'antenna', name: { id: 'Antena', en: 'Antenna' } },
    { id: 'ears', name: { id: 'Telinga', en: 'Cat Ears' } },
    { id: 'hat', name: { id: 'Topi', en: 'Party Hat' } },
    { id: 'crown', name: { id: 'Mahkota', en: 'Crown' } },
    { id: 'bow', name: { id: 'Pita', en: 'Bow' } },
    { id: 'flower', name: { id: 'Bunga', en: 'Flower' } },
    { id: 'wings', name: { id: 'Sayap', en: 'Wings' } },
    { id: 'headset', name: { id: 'Headset', en: 'Headset' } }
  ];

  const FOODS = [
    { id: 'apple', symbol: 'food-apple' },
    { id: 'cookie', symbol: 'food-cookie' },
    { id: 'berry', symbol: 'food-berry' },
    { id: 'banana', symbol: 'food-banana' },
    { id: 'cupcake', symbol: 'food-cupcake' }
  ];

  const PARTS = ['color', 'body', 'eyes', 'mouth', 'acc'];
  const DEFAULT_MONSTER = { color: 'mint', body: 'round', eyes: '2', mouth: 'smile', acc: 'antenna' };
  const MAX_FEEDS = 3;
  const ANIM_CLASSES = ['anim-dance', 'anim-tickle', 'anim-jump', 'anim-munch', 'anim-kick', 'anim-full'];
  const CHECK_BADGE = '<span class="opt-check" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4l3 3 6.6-7"/></svg></span>';

  /* ---------------------------------------------------------- */
  /* 3. STATE & UTIL                                            */
  /* ---------------------------------------------------------- */
  let lang = 'en';
  let theme = 'light';
  let soundOn = true;
  let currentTab = 'color';
  let isAlive = false;
  let statusKey = 'buildHint';
  let fullness = 0;
  let monster = Object.assign({}, DEFAULT_MONSTER);
  let reduceMotion = false;
  let audioCtx = null;
  let animTimer = 0;
  let feedTimer = 0;
  let funTimer = 0;
  let confettiRaf = 0;

  function t() {
    return TEXT[lang] || TEXT.en;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function storeGet(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }

  function storeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (error) { /* penyimpanan tidak tersedia */ }
  }

  function colorOf(id) {
    return COLORS.find((item) => item.id === id) || COLORS[0];
  }

  function findItem(list, id) {
    return list.find((item) => item.id === id) || null;
  }

  function listFor(part) {
    if (part === 'color') return COLORS;
    if (part === 'body') return BODIES;
    if (part === 'eyes') return EYES;
    if (part === 'mouth') return MOUTHS;
    if (part === 'acc') return ACCESSORIES;
    return [];
  }

  const els = {
    root: document.documentElement,
    metaTheme: document.querySelector('meta[name="theme-color"]'),
    metaDesc: document.querySelector('meta[name="description"]'),
    btnReset: document.getElementById('btnReset'),
    btnSound: document.getElementById('btnSound'),
    btnTheme: document.getElementById('btnTheme'),
    langSwitch: document.getElementById('langSwitch'),
    langButtons: Array.from(document.querySelectorAll('.lang-btn')),
    stage: document.getElementById('stage'),
    stageGlow: document.getElementById('stageGlow'),
    stagePill: document.getElementById('stagePill'),
    starfield: document.getElementById('starfield'),
    foodLayer: document.getElementById('foodLayer'),
    funLayer: document.getElementById('funLayer'),
    monsterBtn: document.getElementById('monsterBtn'),
    monsterWrap: document.getElementById('monsterWrap'),
    monsterSvg: document.getElementById('monsterSvg'),
    partTabs: document.getElementById('partTabs'),
    tabs: Array.from(document.querySelectorAll('.tab')),
    builderPanel: document.getElementById('builderPanel'),
    playPanel: document.getElementById('playPanel'),
    optionsPanel: document.getElementById('optionsPanel'),
    optionsGrid: document.getElementById('optionsGrid'),
    btnRandom: document.getElementById('btnRandom'),
    btnLife: document.getElementById('btnLife'),
    btnFeed: document.getElementById('btnFeed'),
    feedLabel: document.getElementById('feedLabel'),
    btnJump: document.getElementById('btnJump'),
    btnDance: document.getElementById('btnDance'),
    btnBall: document.getElementById('btnBall'),
    btnEdit: document.getElementById('btnEdit'),
    tummyMeter: document.getElementById('tummyMeter'),
    tummyDots: Array.from(document.querySelectorAll('#tummyMeter .tummy-dot')),
    confetti: document.getElementById('confettiCanvas')
  };

  /* ---------------------------------------------------------- */
  /* 4. GAMBAR SVG MONSTER & PRATINJAU OPSI                     */
  /* ---------------------------------------------------------- */
  function getMouthSvg(mouthId) {
    switch (mouthId) {
      case 'tooth':
        return '<path d="M88 134 Q110 156 132 134" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/><rect x="104" y="143" width="12" height="11" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>';
      case 'wow':
        return '<ellipse cx="110" cy="140" rx="14" ry="15" fill="#9f1239" stroke="#1e293b" stroke-width="4.5"/><ellipse cx="110" cy="146" rx="8" ry="5" fill="#fb7185"/>';
      case 'tongue':
        return '<path d="M88 134 Q110 156 132 134" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/><path d="M101 143 Q110 166 119 143 Z" fill="#fb7185" stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round"/><line x1="110" y1="145" x2="110" y2="152" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>';
      case 'laugh':
        return '<path d="M84 130 Q110 168 136 130 Z" fill="#9f1239" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/><path d="M96 147 Q110 137 124 147 Q110 157 96 147 Z" fill="#fb7185"/><rect x="96" y="131" width="28" height="6" rx="2" fill="#ffffff"/>';
      case 'whistle':
        return '<path d="M94 139 Q100 132 106 139 Q110 144 114 139 Q120 132 126 139" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/><circle cx="110" cy="139" r="5" fill="#9f1239" stroke="#1e293b" stroke-width="2.5"/>';
      case 'cat':
        return '<path d="M88 136 Q99 148 110 134 Q121 148 132 136" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'mustache':
        return '<path d="M110 130 Q98 118 82 131 Q74 136 78 124 Q88 134 110 130 Z" fill="#451a03" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/><path d="M110 130 Q122 118 138 131 Q146 136 142 124 Q132 134 110 130 Z" fill="#451a03" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/><path d="M94 142 Q110 156 126 142" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>';
      case 'smile':
      default:
        return '<path d="M88 134 Q110 156 132 134" fill="none" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/>';
    }
  }

  function bodyShapeSvg(bodyId, colObj, strokeWidth) {
    const sw = strokeWidth;
    if (bodyId === 'square') {
      return '<rect x="44" y="54" width="132" height="128" rx="38" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="' + sw + '"/><rect x="74" y="128" width="72" height="38" rx="19" fill="#ffffff" opacity="0.28"/>';
    }
    if (bodyId === 'fluffy') {
      return '<path d="M56 158 Q30 150 38 122 Q26 92 54 78 Q62 46 96 54 Q110 38 128 54 Q162 46 168 78 Q196 92 182 122 Q190 150 164 158 Q144 186 110 182 Q76 186 56 158 Z" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/><ellipse cx="110" cy="146" rx="36" ry="22" fill="#ffffff" opacity="0.28"/>';
    }
    return '<circle cx="110" cy="118" r="68" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="' + sw + '"/><ellipse cx="110" cy="148" rx="38" ry="24" fill="#ffffff" opacity="0.28"/>';
  }

  const BODY_VIEW = {
    round: '34 42 152 152',
    square: '38 48 144 140',
    fluffy: '24 34 172 156'
  };

  function bodyPreviewSvg(bodyId, colObj) {
    const view = BODY_VIEW[bodyId] || BODY_VIEW.round;
    return '<svg viewBox="' + view + '" aria-hidden="true" focusable="false">' + bodyShapeSvg(bodyId, colObj, 9) + '</svg>';
  }

  function eyesPreviewSvg(eyesId) {
    const dot = '<circle cx="24" cy="18" r="4.6" fill="#0f172a"/><circle cx="22" cy="16" r="1.8" fill="#ffffff"/>';
    if (eyesId === '1') {
      return '<svg viewBox="0 0 48 40" aria-hidden="true" focusable="false"><circle cx="24" cy="20" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>' + dot.replace('cx="24" cy="18"', 'cx="24" cy="20"') + '</svg>';
    }
    if (eyesId === '3') {
      return '<svg viewBox="0 0 48 40" aria-hidden="true" focusable="false">' +
        '<circle cx="11" cy="22" r="5.8" fill="#ffffff" stroke="#1e293b" stroke-width="2.6"/><circle cx="11" cy="22" r="2.6" fill="#0f172a"/>' +
        '<circle cx="24" cy="13" r="6.8" fill="#ffffff" stroke="#1e293b" stroke-width="2.8"/><circle cx="24" cy="13" r="3.1" fill="#0f172a"/><circle cx="22.8" cy="11.8" r="1.2" fill="#ffffff"/>' +
        '<circle cx="37" cy="22" r="5.8" fill="#ffffff" stroke="#1e293b" stroke-width="2.6"/><circle cx="37" cy="22" r="2.6" fill="#0f172a"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 48 40" aria-hidden="true" focusable="false">' +
      '<circle cx="15" cy="20" r="7.8" fill="#ffffff" stroke="#1e293b" stroke-width="2.8"/><circle cx="15" cy="20" r="3.6" fill="#0f172a"/><circle cx="13.5" cy="18.5" r="1.4" fill="#ffffff"/>' +
      '<circle cx="33" cy="20" r="7.8" fill="#ffffff" stroke="#1e293b" stroke-width="2.8"/><circle cx="33" cy="20" r="3.6" fill="#0f172a"/><circle cx="31.5" cy="18.5" r="1.4" fill="#ffffff"/>' +
      '</svg>';
  }

  function accPreviewSvg(accId, colObj) {
    let behind = '';
    let front = '';
    if (accId === 'horns') {
      behind = '<path d="M11 31 Q3 18 10 10 Q19 15 22 29 Z" fill="#fef08a" stroke="#a16207" stroke-width="2.2" stroke-linejoin="round"/><path d="M37 31 Q45 18 38 10 Q29 15 26 29 Z" fill="#fef08a" stroke="#a16207" stroke-width="2.2" stroke-linejoin="round"/>';
    } else if (accId === 'antenna') {
      behind = '<line x1="24" y1="29" x2="24" y2="10" stroke="' + colObj.stroke + '" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="8" r="4.4" fill="#fde047" stroke="#a16207" stroke-width="1.8"/><circle cx="22.6" cy="6.7" r="1.2" fill="#ffffff" opacity="0.85"/>';
    } else if (accId === 'ears') {
      behind = '<polygon points="13,31 5,12 24,23" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="2.4" stroke-linejoin="round"/><polygon points="13,27 9,17 19,23" fill="#fbcfe8"/>' +
        '<polygon points="35,31 43,12 24,23" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="2.4" stroke-linejoin="round"/><polygon points="35,27 39,17 29,23" fill="#fbcfe8"/>';
    } else if (accId === 'hat') {
      behind = '<polygon points="24,3 12,29 36,29" fill="#f43f5e" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/><line x1="17.5" y1="19" x2="30.5" y2="19" stroke="#fde047" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="4" r="3.4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>';
    } else if (accId === 'crown') {
      behind = '<path d="M11 29 9 12l9 7 6-12 6 12 9-7-2 17Z" fill="#fbbf24" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/><rect x="11" y="25" width="26" height="6" rx="2.2" fill="#fcd34d" stroke="#b45309" stroke-width="2"/><circle cx="24" cy="22" r="2.6" fill="#f43f5e"/><circle cx="16" cy="28" r="1.5" fill="#38bdf8"/><circle cx="32" cy="28" r="1.5" fill="#38bdf8"/>';
    } else if (accId === 'bow') {
      behind = '<path d="M32 15C25 7 16 8 15 13c-1 5 7 9 17 6Z" fill="#fb7185" stroke="#be123c" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 15c7-8 16-7 17-2 1 5-7 9-17 6Z" fill="#fb7185" stroke="#be123c" stroke-width="2.2" stroke-linejoin="round"/><circle cx="32" cy="17" r="4.2" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/><circle cx="30.7" cy="15.7" r="1.2" fill="#fecdd3"/>';
    } else if (accId === 'flower') {
      behind = '<circle cx="34" cy="7.5" r="5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.8"/><circle cx="41" cy="12" r="5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.8"/><circle cx="38.5" cy="20.5" r="5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.8"/><circle cx="29.5" cy="20.5" r="5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.8"/><circle cx="27" cy="12" r="5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.8"/><circle cx="34" cy="14.5" r="4" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>';
    } else if (accId === 'wings') {
      behind = '<path d="M20 28C13 18 6 10 3 15c-2 5 3 10 6 12-4 2-6 6-2 9 4 2 9-2 13-7Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/><path d="M28 28c7-10 14-18 17-13 2 5-3 10-6 12 4 2 6 6 2 9-4 2-9-2-13-7Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/>';
    } else if (accId === 'headset') {
      front = '<path d="M7 36V27a17 17 0 0 1 34 0v9" fill="none" stroke="#334155" stroke-width="3.8" stroke-linecap="round"/><rect x="2.5" y="27" width="9" height="13" rx="4.5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/><rect x="36.5" y="27" width="9" height="13" rx="4.5" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/><rect x="4.5" y="30" width="2.6" height="7" rx="1.3" fill="#bae6fd" opacity=".8"/><rect x="40.9" y="30" width="2.6" height="7" rx="1.3" fill="#bae6fd" opacity=".8"/>';
    }
    const head = '<path d="M9 43a15 15 0 0 1 30 0Z" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M13.5 39.5c2-3.6 4.6-5.4 7.6-5.6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.5"/>';
    return '<svg viewBox="0 0 48 44" aria-hidden="true" focusable="false">' + behind + head + front + '</svg>';
  }

  function renderMonster() {
    const colObj = colorOf(monster.color);
    els.stageGlow.style.background = colObj.glow;

    let accSvg = '';
    let frontAccSvg = '';
    if (monster.acc === 'horns') {
      accSvg = '<path d="M62 66 Q44 36 58 24 Q70 36 80 60 Z" fill="#fef08a" stroke="#a16207" stroke-width="4" stroke-linejoin="round"/><path d="M158 66 Q176 36 162 24 Q150 36 140 60 Z" fill="#fef08a" stroke="#a16207" stroke-width="4" stroke-linejoin="round"/>';
    } else if (monster.acc === 'antenna') {
      accSvg = '<line x1="110" y1="54" x2="110" y2="20" stroke="' + colObj.stroke + '" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="18" r="10" fill="#fde047" stroke="#a16207" stroke-width="3.5"/><circle cx="107" cy="15" r="3" fill="#ffffff" opacity="0.85"/>';
    } else if (monster.acc === 'ears') {
      accSvg = '<polygon points="54,76 42,26 92,56" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="5" stroke-linejoin="round"/><polygon points="58,68 50,39 80,58" fill="#fbcfe8"/>' +
        '<polygon points="166,76 178,26 128,56" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="5" stroke-linejoin="round"/><polygon points="162,68 170,39 140,58" fill="#fbcfe8"/>';
    } else if (monster.acc === 'hat') {
      accSvg = '<polygon points="110,8 78,60 142,60" fill="#f43f5e" stroke="#9f1239" stroke-width="4" stroke-linejoin="round"/><line x1="92" y1="38" x2="128" y2="38" stroke="#fde047" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="10" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>';
    } else if (monster.acc === 'crown') {
      accSvg = '<path d="M70 64 64 28l24 14 22-24 22 24 24-14-6 36Z" fill="#fbbf24" stroke="#b45309" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<rect x="68" y="52" width="84" height="14" rx="5" fill="#fcd34d" stroke="#b45309" stroke-width="4"/>' +
        '<circle cx="110" cy="45" r="6" fill="#f43f5e" stroke="#9f1239" stroke-width="2.5"/>' +
        '<circle cx="84" cy="55" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
        '<circle cx="136" cy="55" r="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>';
    } else if (monster.acc === 'bow') {
      accSvg = '<path d="M148 50c-16-26-42-30-46-12-4 16 18 26 46 14Z" fill="#fb7185" stroke="#be123c" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<path d="M148 50c16-26 42-30 46-12 4 16-18 26-46 14Z" fill="#fb7185" stroke="#be123c" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<circle cx="148" cy="54" r="10" fill="#f43f5e" stroke="#9f1239" stroke-width="4"/><circle cx="145" cy="51" r="3" fill="#fecdd3"/>';
    } else if (monster.acc === 'flower') {
      accSvg = '<circle cx="76" cy="25" r="12" fill="#fbcfe8" stroke="#be185d" stroke-width="4"/>' +
        '<circle cx="90" cy="33" r="12" fill="#fbcfe8" stroke="#be185d" stroke-width="4"/>' +
        '<circle cx="85" cy="49" r="12" fill="#fbcfe8" stroke="#be185d" stroke-width="4"/>' +
        '<circle cx="67" cy="49" r="12" fill="#fbcfe8" stroke="#be185d" stroke-width="4"/>' +
        '<circle cx="62" cy="33" r="12" fill="#fbcfe8" stroke="#be185d" stroke-width="4"/>' +
        '<circle cx="76" cy="38" r="9.5" fill="#fde047" stroke="#a16207" stroke-width="4"/>';
    } else if (monster.acc === 'wings') {
      accSvg = '<path d="M70 116C50 86 26 64 14 78 6 88 14 104 26 110 14 116 10 130 20 138c12 10 32-2 48-14Z" fill="#bae6fd" stroke="#0369a1" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<path d="M150 116c20-30 44-52 56-38 8 10 0 26-12 32 12 6 16 20 6 28-12 10-32-2-48-14Z" fill="#bae6fd" stroke="#0369a1" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<path d="M62 116c-14-14-28-28-36-32M60 124c-12-2-24-5-32-10M158 116c14-14 28-28 36-32M160 124c12-2 24-5 32-10" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>';
    } else if (monster.acc === 'headset') {
      frontAccSvg = '<path d="M50 114C46 10 174 10 170 114" fill="none" stroke="#334155" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M50 114C46 10 174 10 170 114" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" opacity=".65"/>' +
        '<rect x="28" y="90" width="26" height="46" rx="13" fill="#38bdf8" stroke="#0c4a6e" stroke-width="4.5"/><rect x="34" y="99" width="9" height="28" rx="4.5" fill="#bae6fd" opacity=".72"/>' +
        '<rect x="166" y="90" width="26" height="46" rx="13" fill="#38bdf8" stroke="#0c4a6e" stroke-width="4.5"/><rect x="177" y="99" width="9" height="28" rx="4.5" fill="#bae6fd" opacity=".72"/>';
    }

    const limbsSvg = '<ellipse cx="44" cy="126" rx="16" ry="11" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="4.5" transform="rotate(-18 44 126)"/>' +
      '<ellipse cx="176" cy="126" rx="16" ry="11" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="4.5" transform="rotate(18 176 126)"/>' +
      '<ellipse cx="80" cy="192" rx="16" ry="11" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="4.5"/>' +
      '<ellipse cx="140" cy="192" rx="16" ry="11" fill="' + colObj.hex + '" stroke="' + colObj.stroke + '" stroke-width="4.5"/>';

    const bodySvg = bodyShapeSvg(monster.body, colObj, 6);

    let eyesSvg = '';
    if (monster.eyes === '1') {
      eyesSvg = '<circle cx="110" cy="100" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="4.5"/><circle cx="110" cy="100" r="11" fill="#0f172a"/><circle cx="105" cy="94" r="4.5" fill="#ffffff"/>';
    } else if (monster.eyes === '2') {
      eyesSvg = '<circle cx="84" cy="102" r="16" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><circle cx="84" cy="102" r="7.5" fill="#0f172a"/><circle cx="80.5" cy="98" r="3" fill="#ffffff"/>' +
        '<circle cx="136" cy="102" r="16" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><circle cx="136" cy="102" r="7.5" fill="#0f172a"/><circle cx="132.5" cy="98" r="3" fill="#ffffff"/>';
    } else {
      eyesSvg = '<circle cx="76" cy="106" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/><circle cx="76" cy="106" r="6" fill="#0f172a"/><circle cx="73" cy="103" r="2.2" fill="#ffffff"/>' +
        '<circle cx="110" cy="90" r="15" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/><circle cx="110" cy="90" r="7" fill="#0f172a"/><circle cx="107" cy="87" r="2.6" fill="#ffffff"/>' +
        '<circle cx="144" cy="106" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/><circle cx="144" cy="106" r="6" fill="#0f172a"/><circle cx="141" cy="103" r="2.2" fill="#ffffff"/>';
    }

    const cheeksSvg = '<ellipse cx="66" cy="124" rx="9" ry="5.5" fill="#fb7185" opacity="0.5"/><ellipse cx="154" cy="124" rx="9" ry="5.5" fill="#fb7185" opacity="0.5"/>';
    els.monsterSvg.innerHTML = accSvg + limbsSvg + bodySvg + eyesSvg + cheeksSvg + frontAccSvg + getMouthSvg(monster.mouth);
  }

  /* ---------------------------------------------------------- */
  /* 5. TAB & OPSI PERAKIT                                      */
  /* ---------------------------------------------------------- */
  function renderOptions() {
    const part = currentTab;
    const colObj = colorOf(monster.color);
    els.optionsGrid.dataset.part = part;
    els.optionsPanel.setAttribute('aria-labelledby', 'tab-' + part);

    const html = listFor(part).map((item) => {
      let preview = '';
      let previewClass = 'opt-preview';
      if (part === 'color') {
        preview = '<span class="swatch" style="--swatch:' + item.hex + ';--swatch-line:' + item.stroke + '"></span>';
      } else if (part === 'body') {
        preview = bodyPreviewSvg(item.id, colObj);
      } else if (part === 'eyes') {
        preview = eyesPreviewSvg(item.id);
      } else if (part === 'mouth') {
        previewClass = 'opt-preview mouth-preview';
        preview = '<svg viewBox="66 112 88 58" aria-hidden="true" focusable="false">' + getMouthSvg(item.id) + '</svg>';
      } else {
        preview = accPreviewSvg(item.id, colObj);
      }

      const active = monster[part] === item.id;
      const label = item.name[lang] || item.name.en;
      return '<button class="option" type="button" data-value="' + esc(item.id) + '" aria-pressed="' + active + '">' +
        '<span class="' + previewClass + '" aria-hidden="true">' + preview + '</span>' +
        '<span class="option-label">' + esc(label) + '</span>' +
        CHECK_BADGE +
        '</button>';
    }).join('');

    els.optionsGrid.innerHTML = html;
  }

  function syncOptionStates() {
    const part = els.optionsGrid.dataset.part;
    const current = monster[part];
    for (const option of els.optionsGrid.querySelectorAll('.option')) {
      option.setAttribute('aria-pressed', String(option.dataset.value === current));
    }
  }

  function syncTabs() {
    for (const tab of els.tabs) {
      const selected = tab.dataset.part === currentTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
  }

  function switchTab(part, focusTab) {
    if (PARTS.indexOf(part) === -1) return;
    const tab = els.tabs.find((button) => button.dataset.part === part);
    if (currentTab !== part) {
      currentTab = part;
      syncTabs();
      renderOptions();
    }
    if (focusTab && tab) tab.focus({ preventScroll: true });
  }

  function selectPart(part, value) {
    if (isAlive || PARTS.indexOf(part) === -1) return;
    if (!findItem(listFor(part), value)) return;
    if (monster[part] !== value) {
      monster[part] = value;
      renderMonster();
      syncOptionStates();
      setStatus('buildHint');
    }
    playPop();
    triggerAnim('tickle', 450);
  }

  function randomizeMonster() {
    if (isAlive) return;
    const pick = (list) => list[Math.floor(Math.random() * list.length)].id;
    monster = {
      color: pick(COLORS),
      body: pick(BODIES),
      eyes: pick(EYES),
      mouth: pick(MOUTHS),
      acc: pick(ACCESSORIES)
    };
    renderMonster();
    renderOptions();
    setStatus('randomHint');
    playMonsterGiggle();
    triggerAnim('dance', 850);
  }

  /* ---------------------------------------------------------- */
  /* 6. MODE HIDUP, GELITIK, MAKAN, LOMPAT                      */
  /* ---------------------------------------------------------- */
  function setStatus(key) {
    if (!TEXT[lang][key]) key = 'buildHint';
    statusKey = key;
    els.stagePill.textContent = t()[key];
  }

  function syncStatus() {
    els.stagePill.textContent = t()[statusKey] || t().buildHint;
  }

  function updateMonsterButton() {
    const label = isAlive ? t().monsterTickle : t().monsterTap;
    els.monsterBtn.setAttribute('aria-label', label);
    els.monsterBtn.title = label;
  }

  function stopAnim() {
    clearTimeout(animTimer);
    animTimer = 0;
    els.monsterWrap.classList.remove(...ANIM_CLASSES);
  }

  function triggerAnim(name, ms) {
    stopAnim();
    if (reduceMotion) return;
    void els.monsterWrap.offsetWidth;
    const cls = 'anim-' + name;
    els.monsterWrap.classList.add(cls);
    animTimer = window.setTimeout(() => {
      els.monsterWrap.classList.remove(cls);
      animTimer = 0;
    }, ms);
  }

  function cancelFeed() {
    clearTimeout(feedTimer);
    feedTimer = 0;
    if (els.foodLayer) els.foodLayer.replaceChildren();
  }

  function clearFun() {
    clearTimeout(funTimer);
    funTimer = 0;
    if (els.funLayer) els.funLayer.replaceChildren();
  }

  function updateFullnessUI() {
    if (!els.tummyMeter) return;
    const tr = t();
    const full = fullness >= MAX_FEEDS;
    els.tummyMeter.setAttribute('aria-valuenow', String(fullness));
    els.tummyMeter.setAttribute('aria-label', tr.tummyAria);
    els.tummyMeter.setAttribute('aria-valuetext',
      lang === 'id' ? fullness + ' dari ' + MAX_FEEDS + ' camilan' : fullness + ' of ' + MAX_FEEDS + ' snacks');
    els.tummyMeter.dataset.full = String(full);
    els.tummyDots.forEach((dot, index) => dot.classList.toggle('is-on', index < fullness));
    if (els.feedLabel) els.feedLabel.textContent = full ? tr.fullBtn : tr.feed;
    if (els.btnFeed) els.btnFeed.classList.toggle('is-full', full);
  }

  function burnFullness() {
    if (fullness <= 0) return;
    fullness -= 1;
    updateFullnessUI();
  }

  function showFun(kind) {
    clearFun();
    if (reduceMotion || !els.funLayer) return;
    const frag = document.createDocumentFragment();
    if (kind === 'ball') {
      const ball = document.createElement('span');
      ball.className = 'fun-ball';
      ball.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#fx-ball"></use></svg>';
      frag.appendChild(ball);
    } else if (kind === 'dance') {
      ['n1', 'n2', 'n3'].forEach((cls) => {
        const note = document.createElement('span');
        note.className = 'fun-note ' + cls;
        note.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#fx-note"></use></svg>';
        frag.appendChild(note);
      });
    }
    els.funLayer.appendChild(frag);
    funTimer = window.setTimeout(clearFun, 1300);
  }

  function bringToLife() {
    if (isAlive) return;
    isAlive = true;
    fullness = 0;
    cancelFeed();
    clearFun();
    els.builderPanel.hidden = true;
    els.playPanel.hidden = false;
    els.stage.dataset.alive = 'true';
    setStatus('aliveHint');
    updateFullnessUI();
    updateMonsterButton();
    playMonsterGiggle();
    triggerAnim('dance', 850);
    launchConfetti();
    els.monsterBtn.focus({ preventScroll: true });
  }

  function backToBuilder(focusTab) {
    isAlive = false;
    fullness = 0;
    cancelFeed();
    clearFun();
    stopAnim();
    stopConfetti();
    els.playPanel.hidden = true;
    els.builderPanel.hidden = false;
    els.stage.dataset.alive = 'false';
    setStatus('buildHint');
    updateFullnessUI();
    updateMonsterButton();
    playPop();
    if (focusTab) {
      const tab = els.tabs.find((button) => button.dataset.part === currentTab);
      if (tab) tab.focus({ preventScroll: true });
    }
  }

  function handleMonsterTap() {
    cancelFeed();
    clearFun();
    setStatus('giggleHint');
    playMonsterGiggle();
    triggerAnim('tickle', 450);
  }

  function feedMonster() {
    if (!isAlive) return;
    cancelFeed();
    clearFun();
    if (fullness >= MAX_FEEDS) {
      setStatus('fullHint');
      playFull();
      triggerAnim('full', 620);
      return;
    }
    const food = FOODS[Math.floor(Math.random() * FOODS.length)];
    if (!reduceMotion) {
      const el = document.createElement('div');
      el.className = 'food-fly';
      el.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#' + food.symbol + '"></use></svg>';
      el.addEventListener('animationend', () => el.remove());
      els.foodLayer.appendChild(el);
    }
    feedTimer = window.setTimeout(() => {
      feedTimer = 0;
      if (!isAlive) return;
      fullness = Math.min(MAX_FEEDS, fullness + 1);
      updateFullnessUI();
      playCrunch();
      triggerAnim('munch', 550);
      setStatus(fullness >= MAX_FEEDS ? 'fullHint' : 'feedHint');
    }, reduceMotion ? 0 : 280);
  }

  function jumpMonster() {
    if (!isAlive) return;
    cancelFeed();
    clearFun();
    burnFullness();
    playBoing();
    triggerAnim('jump', 650);
    setStatus('jumpHint');
  }

  function danceMonster() {
    if (!isAlive) return;
    cancelFeed();
    burnFullness();
    playDanceTune();
    showFun('dance');
    triggerAnim('dance', 900);
    setStatus('danceHint');
  }

  function playBall() {
    if (!isAlive) return;
    cancelFeed();
    burnFullness();
    playBounce();
    showFun('ball');
    triggerAnim('kick', 560);
    setStatus('ballHint');
  }

  function resetMonster() {
    monster = Object.assign({}, DEFAULT_MONSTER);
    currentTab = 'color';
    syncTabs();
    backToBuilder(false);
    renderMonster();
    renderOptions();
    setStatus('buildHint');
    updateMonsterButton();
  }

  /* ---------------------------------------------------------- */
  /* 7. EFEK SUARA (WEB AUDIO API)                              */
  /* ---------------------------------------------------------- */
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        audioCtx = new AC();
      } catch (error) {
        audioCtx = null;
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try {
        const resumed = audioCtx.resume();
        if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
      } catch (error) { /* audio belum siap */ }
    }
    return audioCtx;
  }

  function playPop() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(720, now + 0.08);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch (error) { /* abaikan */ }
  }

  function playMonsterGiggle() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const base = 360 + Math.random() * 140;
      const hops = [1, 1.35, 1.15, 1.5];
      hops.forEach((mult, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = now + index * 0.08;
        osc.frequency.setValueAtTime(base * mult, start);
        osc.frequency.exponentialRampToValueAtTime(base * mult * 1.18, start + 0.06);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.18, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.1);
      });
    } catch (error) { /* abaikan */ }
  }

  function playCrunch() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [0, 0.12, 0.24].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        const start = now + offset;
        osc.frequency.setValueAtTime(170 + Math.random() * 60, start);
        osc.frequency.exponentialRampToValueAtTime(75, start + 0.07);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.09);
      });
    } catch (error) { /* abaikan */ }
  }

  function playBoing() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.22);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.36);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch (error) { /* abaikan */ }
  }

  function playDanceTune() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [523.25, 587.33, 659.25, 783.99, 659.25, 783.99];
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = now + index * 0.11;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.2);
      });
    } catch (error) { /* abaikan */ }
  }

  function playBounce() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [0, 0.16, 0.32].forEach((offset, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + offset;
        const base = [300, 420, 360][index];
        osc.frequency.setValueAtTime(base, start);
        osc.frequency.exponentialRampToValueAtTime(base * 1.55, start + 0.08);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.13, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.16);
      });
    } catch (error) { /* abaikan */ }
  }

  function playFull() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [0, 0.16].forEach((offset, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + offset;
        osc.frequency.setValueAtTime(index === 0 ? 300 : 240, start);
        osc.frequency.exponentialRampToValueAtTime(index === 0 ? 250 : 180, start + 0.2);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      });
    } catch (error) { /* abaikan */ }
  }

  /* ---------------------------------------------------------- */
  /* 8. BINTANG & KONFETI                                       */
  /* ---------------------------------------------------------- */
  function createStarfield() {
    if (!els.starfield) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 34; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      const size = (Math.random() * 2.6 + 1.4).toFixed(1);
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = (Math.random() * 100).toFixed(1) + '%';
      star.style.top = (Math.random() * 100).toFixed(1) + '%';
      star.style.setProperty('--dur', (Math.random() * 3 + 2).toFixed(2) + 's');
      star.style.setProperty('--delay', (-Math.random() * 4).toFixed(2) + 's');
      frag.appendChild(star);
    }
    els.starfield.appendChild(frag);
  }

  function stopConfetti() {
    if (confettiRaf) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = 0;
    }
    if (!els.confetti) return;
    const ctx = els.confetti.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, els.confetti.width, els.confetti.height);
    ctx.restore();
  }

  function launchConfetti() {
    if (reduceMotion || !els.confetti) return;
    const canvas = els.confetti;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    stopConfetti();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#fde047', '#4ade80', '#38bdf8', '#fb7185', '#c084fc', '#ffffff'];
    const count = Math.min(90, Math.max(45, Math.floor(width / 6)));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.25,
      r: 3.5 + Math.random() * 3.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2.4 + Math.random() * 3.8,
      vx: Math.random() * 2.4 - 1.2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.22
    }));

    let frames = 0;
    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (typeof ctx.roundRect === 'function') {
          ctx.beginPath();
          ctx.roundRect(-p.r, -p.r * 0.65, p.r * 2, p.r * 1.3, 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.r, -p.r * 0.65, p.r * 2, p.r * 1.3);
        }
        ctx.restore();
      }
      frames += 1;
      if (frames < 160) {
        confettiRaf = requestAnimationFrame(draw);
      } else {
        confettiRaf = 0;
        ctx.clearRect(0, 0, width, height);
      }
    }
    confettiRaf = requestAnimationFrame(draw);
  }

  /* ---------------------------------------------------------- */
  /* 9. TEMA, BAHASA, SUARA                                     */
  /* ---------------------------------------------------------- */
  function applyTheme() {
    els.root.dataset.theme = theme;
    els.root.dataset.sound = soundOn ? 'on' : 'off';
    if (els.metaTheme) els.metaTheme.setAttribute('content', theme === 'dark' ? '#0b1026' : '#f6f1ff');

    const tr = t();
    const soundLabel = soundOn ? tr.soundOn : tr.soundOff;
    els.btnSound.setAttribute('aria-pressed', String(soundOn));
    els.btnSound.setAttribute('aria-label', soundLabel);
    els.btnSound.title = soundLabel;

    const themeLabel = theme === 'dark' ? tr.themeToLight : tr.themeToDark;
    els.btnTheme.setAttribute('aria-label', themeLabel);
    els.btnTheme.title = themeLabel;

    els.btnReset.setAttribute('aria-label', tr.resetLabel);
    els.btnReset.title = tr.resetLabel;
  }

  function applyLang(next) {
    lang = next === 'id' ? 'id' : 'en';
    storeSet('littlelab.lang', lang);
    els.root.lang = lang;
    els.root.dataset.lang = lang;

    const tr = t();
    document.title = tr.docTitle;
    if (els.metaDesc) els.metaDesc.setAttribute('content', tr.metaDesc);
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      const node = document.querySelector(selector);
      if (node) node.setAttribute('content', tr.docTitle);
    }
    for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      const node = document.querySelector(selector);
      if (node) node.setAttribute('content', tr.metaDesc);
    }

    for (const node of document.querySelectorAll('[data-i18n]')) {
      const key = node.dataset.i18n;
      if (tr[key]) node.textContent = tr[key];
    }
    for (const node of document.querySelectorAll('[data-i18n-aria]')) {
      const key = node.dataset.i18nAria;
      if (tr[key]) node.setAttribute('aria-label', tr[key]);
    }

    for (const button of els.langButtons) {
      const on = button.dataset.lang === lang;
      button.classList.toggle('on', on);
      button.setAttribute('aria-pressed', String(on));
    }

    syncStatus();
    updateMonsterButton();
    applyTheme();
    syncTabs();
    renderOptions();
    updateFullnessUI();
  }

  /* ---------------------------------------------------------- */
  /* 10. INISIALISASI & EVENT                                   */
  /* ---------------------------------------------------------- */
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function onMotionChange(event) {
    reduceMotion = event.matches;
    if (reduceMotion) {
      stopConfetti();
      stopAnim();
      cancelFeed();
      clearFun();
    }
  }

  function bindEvents() {
    els.btnReset.addEventListener('click', resetMonster);

    els.btnSound.addEventListener('click', () => {
      soundOn = !soundOn;
      storeSet('littlelab.sound', soundOn ? 'on' : 'off');
      applyTheme();
      if (soundOn) playPop();
    });

    els.btnTheme.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      storeSet('littlelab.theme', theme);
      applyTheme();
    });

    for (const button of els.langButtons) {
      button.addEventListener('click', () => {
        const next = button.dataset.lang === 'id' ? 'id' : 'en';
        if (next !== lang) applyLang(next);
      });
    }

    for (const tab of els.tabs) {
      tab.addEventListener('click', () => switchTab(tab.dataset.part, false));
    }

    els.partTabs.addEventListener('keydown', (event) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (keys.indexOf(event.key) === -1) return;
      event.preventDefault();
      let index = PARTS.indexOf(currentTab);
      if (event.key === 'ArrowRight') index = (index + 1) % PARTS.length;
      else if (event.key === 'ArrowLeft') index = (index - 1 + PARTS.length) % PARTS.length;
      else if (event.key === 'Home') index = 0;
      else index = PARTS.length - 1;
      switchTab(PARTS[index], true);
    });

    els.optionsGrid.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const option = target.closest('.option');
      if (!option || !els.optionsGrid.contains(option)) return;
      selectPart(els.optionsGrid.dataset.part, option.dataset.value);
    });

    els.monsterBtn.addEventListener('click', handleMonsterTap);
    els.btnRandom.addEventListener('click', randomizeMonster);
    els.btnLife.addEventListener('click', bringToLife);
    els.btnFeed.addEventListener('click', feedMonster);
    els.btnJump.addEventListener('click', jumpMonster);
    els.btnDance.addEventListener('click', danceMonster);
    els.btnBall.addEventListener('click', playBall);
    els.btnEdit.addEventListener('click', () => backToBuilder(true));

    if (motionQuery) {
      if (typeof motionQuery.addEventListener === 'function') {
        motionQuery.addEventListener('change', onMotionChange);
      } else if (typeof motionQuery.addListener === 'function') {
        motionQuery.addListener(onMotionChange);
      }
    }
  }

  function init() {
    reduceMotion = motionQuery ? motionQuery.matches : false;
    lang = storeGet('littlelab.lang') === 'id' ? 'id' : 'en';
    theme = storeGet('littlelab.theme') === 'dark' ? 'dark' : 'light';
    soundOn = storeGet('littlelab.sound') !== 'off';

    els.builderPanel.hidden = false;
    els.playPanel.hidden = true;
    els.stage.dataset.alive = 'false';

    createStarfield();
    syncTabs();
    renderMonster();
    applyLang(lang);
    bindEvents();
    updateFullnessUI();
    updateMonsterButton();
  }

  init();
})();
