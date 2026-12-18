/* Siang & Malam — Little Lab
   Bumi berputar pelan; Matahari di kiri, jadi separuh kiri Bumi terang
   (siang) dan separuh kanan gelap (malam). Rumah kecil ikut berputar
   di permukaan: saat rumah di sisi terang = siang, di sisi gelap =
   malam dan lampu jendelanya menyala. Ketuk Bumi = putaran cepat
   sebentar. Tanpa library, tanpa skor. */
(function () {
  'use strict';

  const UI = {
    id: {
      brand: 'Siang & Malam',
      lead: 'Bumi berputar, siang dan malam bergantian.',
      dayWord: 'Siang!',
      daySub: 'Ayo main!',
      nightWord: 'Malam!',
      nightSub: 'Waktunya tidur.',
      dayBtn: 'Siang',
      nightBtn: 'Malam',
      play: 'Putar',
      pause: 'Jeda',
      playLabel: 'Putar Bumi',
      pauseLabel: 'Jeda putaran Bumi',
      sayLabel: 'Dengarkan kalimat siang atau malam',
      sceneLabel: 'Ketuk Bumi untuk memutarnya lebih cepat',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      explain: 'Untuk orang tua: Bumi berputar seperti gasing. Sisi yang menghadap Matahari mengalami siang, sisi sebaliknya malam. Satu putaran penuh Bumi memakan waktu satu hari — itulah sebabnya siang dan malam selalu bergantian.',
      hint: 'Ketuk Bumi untuk memutarnya lebih cepat',
      creditLead: 'Dibuat untuk',
      speakDay: 'Siang! Ayo main!',
      speakNight: 'Malam! Waktunya tidur.',
    },
    en: {
      brand: 'Day & Night',
      lead: 'Earth spins, and day and night take turns.',
      dayWord: 'Daytime!',
      daySub: "Let's play!",
      nightWord: 'Nighttime!',
      nightSub: 'Time to sleep.',
      dayBtn: 'Day',
      nightBtn: 'Night',
      play: 'Play',
      pause: 'Pause',
      playLabel: 'Spin the Earth',
      pauseLabel: 'Pause the Earth',
      sayLabel: 'Hear the day or night sentence',
      sceneLabel: 'Tap the Earth to spin it faster',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      explain: 'For grown-ups: Earth spins like a top. The side facing the Sun has daytime, and the other side has night. One full spin of Earth takes one day — that is why day and night always take turns.',
      hint: 'Tap the Earth to spin it faster',
      creditLead: 'Made for',
      speakDay: "Daytime! Let's play!",
      speakNight: 'Nighttime! Time to sleep.',
    },
  };

  let lang = 'en';
  let theme = 'light';
  try {
    const l = localStorage.getItem('littlelab.lang');
    const t = localStorage.getItem('littlelab.theme');
    if (l === 'en' || l === 'id') lang = l;
    if (t === 'light' || t === 'dark') theme = t;
  } catch (e) { /* localStorage tidak tersedia */ }
  const T = () => UI[lang];

  const $ = (id) => document.getElementById(id);
  const sceneEl = document.querySelector('.scene');
  const continents = $('continents');
  const clouds = $('clouds');
  const house = $('house');
  const houseWindow = $('houseWindow');
  const houseGlow = $('houseGlow');
  const sunSmile = $('sunSmile');
  const stateWord = $('stateWord');
  const stateSub = $('stateSub');
  const btnPlay = $('btnPlay');
  const playIco = $('playIco');
  const playText = $('playText');

  /* --- geometri adegan --- */
  const CX = 405, CY = 210, R = 128;
  /* theta = posisi rumah di permukaan Bumi (derajat, 0 = atas,
     bertambah searah jarum jam). Rumah di separuh kiri (menghadap
     Matahari) saat sin(theta) < 0 -> siang. Tengah hari theta=270,
     tengah malam theta=90. */
  let theta = 240; // mulai pagi menjelang siang
  let isDay = null;

  const BASE_SPEED = 360 / 24000; // satu putaran = 24 detik
  let speed = BASE_SPEED;
  let boost = 0;                  // tambahan kecepatan sesaat (ketuk)
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let jumpTarget = null;          // tujuan tombol Siang/Malam

  function norm360(a) { return ((a % 360) + 360) % 360; }

  function render() {
    const rad = (theta * Math.PI) / 180;
    const hx = CX + R * Math.sin(rad);
    const hy = CY - R * Math.cos(rad);
    /* benua + awan ikut berputar bersama rumah */
    const spin = 'rotate(' + theta + ' ' + CX + ' ' + CY + ')';
    continents.setAttribute('transform', spin);
    clouds.setAttribute('transform', 'rotate(' + theta * 1.12 + ' ' + CX + ' ' + CY + ')');
    /* rumah berdiri tegak lurus permukaan, atap menjauhi pusat Bumi */
    house.setAttribute('transform',
      'translate(' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ') rotate(' + theta + ') scale(1.35)');

    const day = Math.sin(rad) < 0;
    if (day !== isDay) {
      isDay = day;
      sceneEl.classList.toggle('is-night', !day);
      stateWord.textContent = day ? T().dayWord : T().nightWord;
      stateSub.textContent = day ? T().daySub : T().nightSub;
      houseWindow.setAttribute('fill', day ? '#aee3ff' : '#ffd479');
      houseGlow.setAttribute('opacity', day ? '0' : '0.4');
      sunSmile.setAttribute('d', day ? 'M82 216q22 20 44 0' : 'M86 220q18 12 36 0');
    }
  }

  /* --- animasi --- */
  let lastTs = null;
  function frame(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(ts - lastTs, 100);
    lastTs = ts;

    if (jumpTarget !== null) {
      /* meluncur ke posisi siang/malam terdekat searah putaran */
      const diff = norm360(jumpTarget - theta);
      const step = Math.max(diff * 0.06, 0.12) * (dt / 16.7);
      if (diff < 0.6) { theta = jumpTarget; jumpTarget = null; }
      else theta = norm360(theta + Math.min(step, diff));
      render();
    } else if (playing || boost > 0.001) {
      boost *= Math.pow(0.5, dt / 900); // boost meluruh ~0,9 dtk
      theta = norm360(theta + (playing ? speed : 0) * dt + boost * dt);
      render();
    }
    requestAnimationFrame(frame);
  }

  /* --- suara --- */
  function speak(text) {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = 0.85;
      u.pitch = 1.1;
      const voices = window.speechSynthesis.getVoices();
      for (const v of voices) {
        if (v.lang && v.lang.toLowerCase().indexOf(u.lang.slice(0, 2)) === 0) { u.voice = v; break; }
      }
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* suara tidak tersedia */ }
  }

  /* --- bahasa & tema --- */
  function applyLang() {
    const t = T();
    document.documentElement.lang = lang;
    document.title = t.brand + ' · Little Lab';
    $('brandText').textContent = t.brand;
    $('lead').textContent = t.lead;
    $('dayText').textContent = t.dayBtn;
    $('nightText').textContent = t.nightBtn;
    $('explain').textContent = t.explain;
    $('hintline').textContent = t.hint;
    $('creditLead').textContent = t.creditLead;
    $('btnSay').setAttribute('aria-label', t.sayLabel);
    $('btnSay').title = t.sayLabel;
    $('sceneBtn').setAttribute('aria-label', t.sceneLabel);
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    isDay = null; // paksa teks siang/malam digambar ulang
    render();
    syncPlayBtn();
    syncThemeBtn();
  }
  function syncPlayBtn() {
    const t = T();
    playText.textContent = playing ? t.pause : t.play;
    btnPlay.setAttribute('aria-label', playing ? t.pauseLabel : t.playLabel);
    playIco.innerHTML = playing
      ? '<rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" />'
      : '<path d="M8 5.5v13l11-6.5Z" />';
  }
  function syncThemeBtn() {
    const label = theme === 'light' ? T().themeToDark : T().themeToLight;
    $('btnTheme').setAttribute('aria-label', label);
    $('btnTheme').title = label;
  }

  /* --- interaksi --- */
  $('sceneBtn').addEventListener('click', () => {
    boost = Math.min(boost + BASE_SPEED * 7, BASE_SPEED * 14);
    if (!playing) { /* tetap bisa berputar sesaat walau dijeda */ }
  });
  $('btnDay').addEventListener('click', () => { jumpTarget = 270; });
  $('btnNight').addEventListener('click', () => { jumpTarget = 90; });
  btnPlay.addEventListener('click', () => {
    playing = !playing;
    jumpTarget = null;
    syncPlayBtn();
  });
  $('btnSay').addEventListener('click', () => {
    speak(isDay ? T().speakDay : T().speakNight);
  });
  $('btnTheme').addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#05081a');
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) { /* abaikan */ }
    syncThemeBtn();
  });
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => {
      lang = b.dataset.lang;
      try { localStorage.setItem('littlelab.lang', lang); } catch (e) { /* abaikan */ }
      applyLang();
    });
  });

  applyLang();
  requestAnimationFrame(frame);
})();
