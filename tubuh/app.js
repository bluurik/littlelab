/* Bengkel Tubuhku · Inside My Body — Little Lab
   Dua kegiatan tanpa skor/akun/iklan:
   1) Perjalanan Apel: mulut -> kerongkongan -> lambung -> usus halus -> usus besar.
   2) Detak Jantung: karakter melompat/istirahat, jantung berdetak lebih cepat saat aktif.
   Audio memakai Web Audio (detak) + Web Speech (suara ID/EN); tanpa berkas audio. */
(function () {
  'use strict';

  var STR = {
    id: {
      brand: 'Bengkel Tubuhku',
      backLabel: 'Kembali ke Little Lab',
      docTitle: 'Bengkel Tubuhku · Little Lab',
      lead: 'Jelajahi dalam tubuh lewat dua kegiatan kecil.',
      tabsLabel: 'Pilih kegiatan',
      tabJourney: 'Perjalanan Apel',
      tabHeart: 'Detak Jantung',
      journeyAria: 'Anak kartun dengan organ pencernaan: mulut, kerongkongan, lambung, usus halus, usus besar.',
      heartAria: 'Anak kartun tersenyum dengan jantung berkarakter di dadanya.',
      stepCount: 'Langkah {n} dari {total}',
      next: 'Lanjut',
      again: 'Ulangi',
      prev: 'Kembali',
      listen: 'Dengar',
      listenAria: 'Dengarkan langkah ini',
      stopsLabel: 'Pilih bagian tubuh',
      heartBadge: 'Detak jantung',
      heartStates: ['Tenang', 'Bergerak', 'Cepat'],
      heartLines: [
        'Jantung berdetak pelan saat kamu tenang.',
        'Jantung mulai berdetak lebih cepat karena kamu bergerak.',
        'Jantung berdetak cepat karena tubuhmu sedang aktif.'
      ],
      heartBody: 'Jantung memompa darah ke seluruh tubuh. Saat kamu bergerak, otot butuh lebih banyak oksigen, jadi jantung berdetak lebih cepat.',
      heartHint: 'Ketuk Lompat beberapa kali, lalu Istirahat.',
      jump: 'Lompat',
      rest: 'Istirahat',
      hearHeart: 'Dengar penjelasan',
      soundOn: 'Matikan suara',
      soundOff: 'Nyalakan suara',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      langLabel: 'Bahasa',
      parentTitle: 'Untuk orang tua',
      journeyNote: 'Ini penyederhanaan untuk balita: organ digambar sebagai karakter ramah, bukan anatomi medis. Istilah yang dipakai adalah lambung (bukan “perut” untuk organ), usus halus, dan usus besar. Perjalanan makanan bisa memakan waktu beberapa jam; ajak anak bercerita tanpa perlu menghafal urutan.',
      heartNote: 'Detak jantung di sini adalah simulasi sederhana untuk mengenalkan bahwa jantung memompa darah dan berdetak lebih cepat saat tubuh aktif. Ini bukan alat medis maupun angka medis. Suara detak dibuat lembut langsung di peramban; bila suara tidak tersedia, kegiatan tetap berjalan secara visual.',
      foot: 'Dibuat untuk Besta · © 2026 Little Lab'
    },
    en: {
      brand: 'Inside My Body',
      backLabel: 'Back to Little Lab',
      docTitle: 'Inside My Body · Little Lab',
      lead: 'Explore inside your body with two little activities.',
      tabsLabel: 'Choose an activity',
      tabJourney: 'Apple Journey',
      tabHeart: 'Heartbeat',
      journeyAria: 'Cartoon child with digestive organs: mouth, esophagus, stomach, small intestine, large intestine.',
      heartAria: 'Smiling cartoon child with a friendly heart character in the chest.',
      stepCount: 'Step {n} of {total}',
      next: 'Next',
      again: 'Start over',
      prev: 'Back',
      listen: 'Listen',
      listenAria: 'Listen to this step',
      stopsLabel: 'Choose a body part',
      heartBadge: 'Heartbeat',
      heartStates: ['Calm', 'Moving', 'Fast'],
      heartLines: [
        'Your heart beats slowly when you are calm.',
        'Your heart starts beating faster because you are moving.',
        'Your heart beats fast because your body is active.'
      ],
      heartBody: 'The heart pumps blood around the body. When you move, your muscles need more oxygen, so your heart beats faster.',
      heartHint: 'Tap Jump a few times, then Rest.',
      jump: 'Jump',
      rest: 'Rest',
      hearHeart: 'Hear the explanation',
      soundOn: 'Mute sound',
      soundOff: 'Turn sound on',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
      parentTitle: 'For grown-ups',
      journeyNote: 'A simplified view for young children: organs are drawn as friendly characters, not medical anatomy. The terms used are stomach, small intestine, and large intestine. Food can take a few hours to travel through the body; invite your child to tell the story rather than memorise the order.',
      heartNote: 'The heartbeat here is a simple simulation to introduce how the heart pumps blood and beats faster when the body is active. It is not a medical tool or a medical measurement. Heartbeat sounds are soft and generated in the browser; if sound is unavailable, the visual activity still works.',
      foot: 'Made for Besta · © 2026 Little Lab'
    }
  };

  var STOPS = [
    {
      key: 'mouth', x: 210, y: 126, organ: 'mouth',
      id: { name: 'Mulut', text: 'Apel masuk ke mulut. Gigi mengunyahnya menjadi potongan kecil, dan air liur membasahinya.' },
      en: { name: 'Mouth', text: 'The apple goes into the mouth. Teeth chew it into small pieces, and saliva makes it wet.' }
    },
    {
      key: 'esophagus', x: 204, y: 156, organ: 'esophagus',
      id: { name: 'Kerongkongan', text: 'Potongan apel turun lewat kerongkongan. Kerongkongan adalah pipa yang menghubungkan mulut dan lambung.' },
      en: { name: 'Esophagus', text: 'The pieces of apple slide down the esophagus. The esophagus is the tube that connects the mouth to the stomach.' }
    },
    {
      key: 'stomach', x: 187, y: 222, organ: 'stomach',
      id: { name: 'Lambung', text: 'Di lambung, potongan apel diaduk dan dicampur cairan pencernaan sampai menjadi bubur halus.' },
      en: { name: 'Stomach', text: 'In the stomach, the pieces of apple are mixed with digestive juices until they become a soft mush.' }
    },
    {
      key: 'small', x: 218, y: 292, organ: 'small',
      id: { name: 'Usus halus', text: 'Bubur makanan masuk ke usus halus. Di sini, sari makanan diserap tubuh untuk memberi tenaga.' },
      en: { name: 'Small intestine', text: 'The mushy food moves into the small intestine. Nutrients from the food are absorbed here to give the body energy.' }
    },
    {
      key: 'large', x: 174, y: 322, organ: 'large',
      id: { name: 'Usus besar', text: 'Sisa makanan yang tidak dipakai tubuh masuk ke usus besar. Airnya diserap, lalu sisanya keluar saat buang air besar.' },
      en: { name: 'Large intestine', text: 'Leftover food that the body does not use moves into the large intestine. Water is absorbed, and the rest leaves the body when you go to the toilet.' }
    }
  ];

  function $(id) { return document.getElementById(id); }

  var root = document.documentElement;
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  var lang = 'en';
  var theme = 'light';
  var soundOn = true;
  var mode = '';
  var stepIndex = 0;
  var activity = 0; // 0 tenang, 1 bergerak, 2 cepat

  try {
    lang = localStorage.getItem('littlelab.lang') === 'id' ? 'id' : 'en';
    theme = localStorage.getItem('littlelab.theme') === 'dark' ? 'dark' : 'light';
  } catch (e) {}

  var stage = $('stage');
  var sceneJourney = $('sceneJourney');
  var sceneHeart = $('sceneHeart');
  var journeySvgTitle = $('journeySvgTitle');
  var heartSvgTitle = $('heartSvgTitle');
  var tabJourney = $('tabJourney');
  var tabHeart = $('tabHeart');
  var modeTabs = $('modeTabs');
  var panelJourney = $('panelJourney');
  var panelHeart = $('panelHeart');
  var stepCount = $('stepCount');
  var stepTitle = $('stepTitle');
  var stepText = $('stepText');
  var btnPrev = $('btnPrev');
  var btnNext = $('btnNext');
  var nextLabel = $('nextLabel');
  var nextIconPath = $('nextIconPath');
  var btnSpeakStep = $('btnSpeakStep');
  var stopsEl = $('stops');
  var stopBtns = Array.prototype.slice.call(stopsEl.querySelectorAll('.stop-btn'));
  var apple = $('apple');
  var journeySpot = $('journeySpot');
  var heartState = $('heartState');
  var heartLine = $('heartLine');
  var heartBody = $('heartBody');
  var heartHint = $('heartHint');
  var btnJump = $('btnJump');
  var btnRest = $('btnRest');
  var btnHearHeart = $('btnHearHeart');
  var btnSound = $('btnSound');
  var btnTheme = $('btnTheme');
  var parentBody = $('parentBody');

  var applePos = { x: STOPS[0].x, y: STOPS[0].y };
  var appleRaf = null;
  var jumpTimer = null;
  var decayTimer = null;
  var beatTimer = null;
  var audioCtx = null;

  function t() { return STR[lang]; }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ---------- Tema & bahasa ---------- */
  function updateThemeLabel() {
    var label = theme === 'dark' ? t().themeToLight : t().themeToDark;
    btnTheme.setAttribute('aria-label', label);
    btnTheme.title = label;
  }
  function applyTheme() {
    root.dataset.theme = theme;
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#05081a' : '#f7f3ea');
    updateThemeLabel();
  }
  function updateSoundLabel() {
    var label = soundOn ? t().soundOn : t().soundOff;
    btnSound.setAttribute('aria-label', label);
    btnSound.title = label;
  }

  function updateParent() {
    parentBody.textContent = mode === 'heart' ? t().heartNote : t().journeyNote;
  }

  function applyLang() {
    var s = t();
    root.lang = lang;
    document.title = s.docTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(s, key)) el.textContent = s[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(s, key)) el.setAttribute('aria-label', s[key]);
    });

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    btnSpeakStep.setAttribute('aria-label', s.listenAria);
    btnSpeakStep.title = s.listenAria;
    btnHearHeart.setAttribute('aria-label', s.hearHeart);
    btnHearHeart.title = s.hearHeart;
    journeySvgTitle.textContent = s.journeyAria;
    heartSvgTitle.textContent = s.heartAria;
    stage.setAttribute('aria-label', mode === 'heart' ? s.heartAria : s.journeyAria);

    updateSoundLabel();
    updateThemeLabel();
    renderJourney();
    renderHeart();
    updateParent();
  }

  function setLang(next) {
    next = next === 'id' ? 'id' : 'en';
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
    cancelSpeech();
    applyLang();
  }

  /* ---------- Suara: Web Speech ---------- */
  function cancelSpeech() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speak(text) {
    if (!soundOn || !text) return;
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return;
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = lang === 'id' ? 'id-ID' : 'en-US';
      u.rate = 0.95;
      u.pitch = 1.05;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      var prefix = lang === 'id' ? 'id' : 'en';
      for (var i = 0; i < voices.length; i++) {
        var vl = (voices[i].lang || '').toLowerCase();
        if (vl.indexOf(prefix) === 0) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- Suara: Web Audio (detak jantung) ---------- */
  function ensureAudio() {
    if (audioCtx) {
      try { if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {}); } catch (e) {}
      return audioCtx;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audioCtx = new AC(); } catch (e) { audioCtx = null; }
    return audioCtx;
  }

  function thump(at, freq, level, dur) {
    if (!audioCtx) return;
    try {
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, at + dur);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(level, at + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(at);
      osc.stop(at + dur + 0.03);
    } catch (e) {}
  }

  function stopHeartbeat() {
    clearTimeout(beatTimer);
    beatTimer = null;
  }

  function scheduleHeartbeat() {
    clearTimeout(beatTimer);
    beatTimer = null;
    if (!soundOn || mode !== 'heart') return;
    var ctx = ensureAudio();
    if (!ctx) return;
    try { if (ctx.state === 'suspended') ctx.resume().catch(function () {}); } catch (e) {}
    var bpm = [60, 78, 104][activity];
    var intervalMs = 60000 / bpm;
    var now = ctx.currentTime + 0.03;
    thump(now, 58, 0.055, 0.16);
    thump(now + Math.min(0.19, (intervalMs / 1000) * 0.28), 46, 0.04, 0.14);
    beatTimer = setTimeout(scheduleHeartbeat, intervalMs);
  }

  function setSound(on) {
    soundOn = !!on;
    btnSound.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    updateSoundLabel();
    if (!soundOn) {
      stopHeartbeat();
      cancelSpeech();
    } else if (mode === 'heart') {
      ensureAudio();
      scheduleHeartbeat();
    }
  }

  /* ---------- Perjalanan Apel ---------- */
  function renderJourney() {
    var s = t();
    var stop = STOPS[stepIndex][lang];
    var last = stepIndex === STOPS.length - 1;

    stepCount.textContent = s.stepCount.replace('{n}', String(stepIndex + 1)).replace('{total}', String(STOPS.length));
    stepTitle.textContent = stop.name;
    stepText.textContent = stop.text;
    btnPrev.disabled = stepIndex === 0;
    nextLabel.textContent = last ? s.again : s.next;
    nextIconPath.setAttribute('d', last ? 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4 4.5v4.8h4.8' : 'M5 12h14M13 6l6 6-6 6');

    stopBtns.forEach(function (b, i) {
      b.textContent = STOPS[i][lang].name;
      b.classList.toggle('on', i === stepIndex);
      if (i === stepIndex) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });

    document.querySelectorAll('#sceneJourney .organ').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-organ') === STOPS[stepIndex].organ);
    });
    journeySpot.setAttribute('cx', String(STOPS[stepIndex].x));
    journeySpot.setAttribute('cy', String(STOPS[stepIndex].y));
    journeySpot.style.opacity = last ? '0.65' : '0.95';
    stage.classList.toggle('done', last);
  }

  function appleTransform(x, y) {
    apple.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
  }

  function moveApple(toIndex, animate) {
    var to = STOPS[toIndex];
    if (appleRaf) { cancelAnimationFrame(appleRaf); appleRaf = null; }
    if (!animate || reducedMotion()) {
      applePos = { x: to.x, y: to.y };
      appleTransform(to.x, to.y);
      return;
    }
    var from = { x: applePos.x, y: applePos.y };
    var start = (window.performance && performance.now) ? performance.now() : Date.now();
    var dur = 430;
    function frame(now) {
      var p = Math.min(1, (now - start) / dur);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      applePos = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
      appleTransform(applePos.x, applePos.y);
      if (p < 1) {
        appleRaf = requestAnimationFrame(frame);
      } else {
        applePos = { x: to.x, y: to.y };
        appleTransform(to.x, to.y);
        appleRaf = null;
      }
    }
    appleRaf = requestAnimationFrame(frame);
  }

  function speakStep() {
    if (!soundOn) setSound(true);
    var s = STOPS[stepIndex][lang];
    speak(s.name + '. ' + s.text);
  }

  function setStep(index, opts) {
    opts = opts || {};
    var next = Math.max(0, Math.min(STOPS.length - 1, index));
    var changed = next !== stepIndex;
    stepIndex = next;
    renderJourney();
    if (opts.animate !== false) moveApple(stepIndex, changed);
    else moveApple(stepIndex, false);
    if (opts.speak) speakStep();
  }

  /* ---------- Detak Jantung ---------- */
  function renderHeart() {
    var s = t();
    heartState.textContent = s.heartStates[activity];
    heartLine.textContent = s.heartLines[activity];
    heartBody.textContent = s.heartBody;
    heartHint.textContent = s.heartHint;
    stage.dataset.level = mode === 'heart' ? String(activity) : '0';
    panelHeart.dataset.level = String(activity);
  }

  function setActivity(level) {
    activity = Math.max(0, Math.min(2, level));
    renderHeart();
    if (mode === 'heart') scheduleHeartbeat();
  }

  function decayActivity() {
    if (activity > 0) {
      setActivity(activity - 1);
      if (activity > 0) decayTimer = setTimeout(decayActivity, 6500);
    }
  }

  function doJump() {
    if (soundOn) ensureAudio();
    sceneHeart.classList.remove('jumping');
    if (sceneHeart.getBoundingClientRect) sceneHeart.getBoundingClientRect();
    sceneHeart.classList.add('jumping');
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(function () { sceneHeart.classList.remove('jumping'); }, 700);
    if (activity < 2) setActivity(activity + 1);
    else if (mode === 'heart') scheduleHeartbeat();
    clearTimeout(decayTimer);
    decayTimer = setTimeout(decayActivity, 6500);
  }

  function doRest() {
    clearTimeout(decayTimer);
    decayTimer = null;
    if (soundOn) ensureAudio();
    sceneHeart.classList.remove('jumping');
    setActivity(0);
  }

  function speakHeart() {
    if (!soundOn) setSound(true);
    var s = t();
    speak(s.heartStates[activity] + '. ' + s.heartLines[activity] + ' ' + s.heartBody);
  }

  /* ---------- Mode ---------- */
  function setMode(next) {
    next = next === 'heart' ? 'heart' : 'journey';
    if (next === mode) return;
    mode = next;
    var isJourney = mode === 'journey';
    cancelSpeech();
    tabJourney.classList.toggle('on', isJourney);
    tabHeart.classList.toggle('on', !isJourney);
    tabJourney.setAttribute('aria-selected', isJourney ? 'true' : 'false');
    tabHeart.setAttribute('aria-selected', isJourney ? 'false' : 'true');
    tabJourney.tabIndex = isJourney ? 0 : -1;
    tabHeart.tabIndex = isJourney ? -1 : 0;
    panelJourney.hidden = !isJourney;
    panelHeart.hidden = isJourney;
    // SVGElement tidak punya properti IDL `hidden`; atur atributnya langsung.
    if (isJourney) {
      sceneJourney.removeAttribute('hidden');
      sceneHeart.setAttribute('hidden', '');
    } else {
      sceneJourney.setAttribute('hidden', '');
      sceneHeart.removeAttribute('hidden');
    }
    stage.dataset.mode = mode;
    stage.classList.toggle('done', isJourney && stepIndex === STOPS.length - 1);
    stage.dataset.level = isJourney ? '0' : String(activity);
    panelHeart.dataset.level = String(activity);
    stage.setAttribute('aria-label', isJourney ? t().journeyAria : t().heartAria);
    updateParent();
    if (mode === 'heart') {
      if (soundOn) ensureAudio();
      scheduleHeartbeat();
    } else {
      stopHeartbeat();
      clearTimeout(decayTimer);
      decayTimer = null;
      sceneHeart.classList.remove('jumping');
      clearTimeout(jumpTimer);
      jumpTimer = null;
    }
  }

  /* ---------- Event ---------- */
  tabJourney.addEventListener('click', function () { setMode('journey'); });
  tabHeart.addEventListener('click', function () { setMode('heart'); });
  modeTabs.addEventListener('keydown', function (e) {
    var key = e.key;
    if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Home' && key !== 'End') return;
    e.preventDefault();
    var next = mode === 'journey' ? 'heart' : 'journey';
    if (key === 'Home') next = 'journey';
    if (key === 'End') next = 'heart';
    setMode(next);
    (next === 'journey' ? tabJourney : tabHeart).focus();
  });

  btnNext.addEventListener('click', function () {
    if (stepIndex === STOPS.length - 1) setStep(0, { animate: false, speak: true });
    else setStep(stepIndex + 1, { animate: true, speak: true });
  });
  btnPrev.addEventListener('click', function () {
    if (stepIndex > 0) setStep(stepIndex - 1, { animate: true, speak: true });
  });
  btnSpeakStep.addEventListener('click', function () { speakStep(); });

  stopBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var i = parseInt(b.getAttribute('data-stop'), 10);
      if (!isNaN(i) && i !== stepIndex) setStep(i, { animate: true, speak: true });
    });
  });

  btnJump.addEventListener('click', doJump);
  btnRest.addEventListener('click', doRest);
  btnHearHeart.addEventListener('click', speakHeart);

  btnSound.addEventListener('click', function () { setSound(!soundOn); });
  btnTheme.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) {}
    applyTheme();
  });
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopHeartbeat();
      cancelSpeech();
    } else if (mode === 'heart' && soundOn) {
      scheduleHeartbeat();
    }
  });

  /* ---------- Mulai ---------- */
  applyTheme();
  applyLang();
  setStep(0, { animate: false });
  setMode('journey');
})();
