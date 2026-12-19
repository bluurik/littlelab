(function () {
  'use strict';

  var UI = {
    id: {
      title: 'Tanam & Tumbuh',
      subtitle: 'Siram dan beri sinar, bijinya tumbuh!',
      back: 'Kembali',
      themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap',
      speak: 'Dengar',
      again: 'Tanam Lagi',
      water: 'Siram',
      sun: 'Sinar Matahari',
      seedLabel: 'Pilih bibit',
      hintWater: 'Sekarang siram airnya!',
      hintSun: 'Sekarang beri sinar matahari!',
      cheerWater: 'Airnya segar! Sekarang sinar matahari, ya.',
      cheerSun: 'Hangat! Sekarang siram air, ya.',
      parentsTitle: 'Untuk orang tua',
      parentsText: 'Tanaman butuh dua hal untuk tumbuh: air dan cahaya matahari, di sini anak memilih bibit (bunga, bunga matahari, tomat, wortel) lalu mengetuknya bergantian, tanpa skor dan tanpa salah. Coba juga yang beneran: letakkan biji kacang hijau di kapas basah dalam gelas bening, siram sedikit tiap hari, dan amati akar serta tunasnya muncul dalam beberapa hari. Anak yang menyiram sendiri biasanya jauh lebih semangat mengamati.',
      footer: 'Dibuat untuk Besta · © 2026 Little Lab'
    },
    en: {
      title: 'Plant & Grow',
      subtitle: 'Water it and give it sunshine, watch it grow!',
      back: 'Back',
      themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
      speak: 'Listen',
      again: 'Plant Again',
      water: 'Water',
      sun: 'Sunshine',
      seedLabel: 'Pick a seed',
      hintWater: 'Now give it water!',
      hintSun: 'Now give it sunshine!',
      cheerWater: 'Fresh water! Now sunshine, please.',
      cheerSun: 'Warm sunshine! Now water, please.',
      parentsTitle: 'For grown-ups',
      parentsText: 'Plants need two things to grow: water and sunlight, here your child picks a seed (flower, sunflower, tomato, carrot) and taps in turn, with no score and no wrong answers. Try it for real too: put a mung bean on damp cotton in a clear cup, add a little water every day, and watch the root and sprout appear within a few days. Children who water it themselves are usually far more excited to observe.',
      footer: 'Made for Besta · © 2026 Little Lab'
    }
  };

  var FLOWER_STAGES = [
    { name: { id: 'Biji', en: 'Seed' }, say: 'bee-jee',
      text: { id: 'Biji kecil tidur di tanah.', en: 'The little seed sleeps in the soil.' } },
    { name: { id: 'Biji Pecah', en: 'Sprouting Seed' }, say: 'bee-jee peh-chah',
      text: { id: 'Biji pecah! Akar kecil keluar.', en: 'The seed cracks open! A tiny root comes out.' } },
    { name: { id: 'Tunas', en: 'Sprout' }, say: 'too-nahs',
      text: { id: 'Tunas naik mencari matahari.', en: 'The sprout grows up to find the sun.' } },
    { name: { id: 'Daun Banyak', en: 'Many Leaves' }, say: 'dah-oon bah-nyak',
      text: { id: 'Daunnya makin banyak dan hijau.', en: 'More and more green leaves.' } },
    { name: { id: 'Kuncup', en: 'Bud' }, say: 'koon-joop',
      text: { id: 'Ada kuncup bunga. Sebentar lagi mekar!', en: 'A flower bud. Almost blooming!' } },
    { name: { id: 'Bunga Mekar', en: 'Blooming Flower' }, say: 'boo-nga meh-kar',
      text: { id: 'Bunganya mekar! Indah sekali!', en: 'The flower blooms! So beautiful!' } }
  ];

  var SUNFLOWER_STAGES = [
    { name: { id: 'Biji', en: 'Seed' }, say: 'bee-jee',
      text: { id: 'Biji bunga matahari tidur di tanah.', en: 'The sunflower seed sleeps in the soil.' } },
    { name: { id: 'Biji Pecah', en: 'Sprouting Seed' }, say: 'bee-jee peh-chah',
      text: { id: 'Biji pecah! Akar kecil keluar.', en: 'The seed cracks open! A tiny root comes out.' } },
    { name: { id: 'Tunas', en: 'Sprout' }, say: 'too-nahs',
      text: { id: 'Tunas kecil naik mencari matahari.', en: 'A little sprout reaches for the sun.' } },
    { name: { id: 'Daun Lebat', en: 'Many Leaves' }, say: 'dah-oon leh-baht',
      text: { id: 'Daunnya makin banyak dan lebar.', en: 'More and more broad green leaves.' } },
    { name: { id: 'Kuncup', en: 'Bud' }, say: 'koon-joop',
      text: { id: 'Kuncup besar siap mekar.', en: 'A big bud is ready to bloom.' } },
    { name: { id: 'Bunga Matahari', en: 'Sunflower' }, say: 'boo-nga mah-tah-hah-ree',
      text: { id: 'Bunga matahari mekar! Kuning cerah!', en: 'The sunflower blooms! Bright yellow!' } }
  ];

  var TOMATO_STAGES = [
    { name: { id: 'Biji', en: 'Seed' }, say: 'bee-jee',
      text: { id: 'Biji tomat kecil tidur di tanah.', en: 'The little tomato seed sleeps in the soil.' } },
    { name: { id: 'Biji Pecah', en: 'Sprouting Seed' }, say: 'bee-jee peh-chah',
      text: { id: 'Biji pecah! Akar kecil keluar.', en: 'The seed cracks open! A tiny root comes out.' } },
    { name: { id: 'Tunas', en: 'Sprout' }, say: 'too-nahs',
      text: { id: 'Tunas tomat naik mencari matahari.', en: 'The tomato sprout grows up to find the sun.' } },
    { name: { id: 'Daun Banyak', en: 'Many Leaves' }, say: 'dah-oon bah-nyak',
      text: { id: 'Daunnya makin banyak dan hijau.', en: 'More and more green leaves.' } },
    { name: { id: 'Bunga Kuning', en: 'Yellow Flower' }, say: 'boo-nga koo-neeng',
      text: { id: 'Bunga kuning kecil muncul! Sebentar lagi jadi buah.', en: 'Tiny yellow flowers appear! Soon they will become fruit.' } },
    { name: { id: 'Tomat Merah', en: 'Red Tomatoes' }, say: 'toh-maht meh-rah',
      text: { id: 'Tomat merah matang! Siap dipanen.', en: 'Red tomatoes are ripe! Ready to pick.' } }
  ];

  var CARROT_STAGES = [
    { name: { id: 'Biji', en: 'Seed' }, say: 'bee-jee',
      text: { id: 'Biji wortel kecil tidur di tanah.', en: 'The little carrot seed sleeps in the soil.' } },
    { name: { id: 'Biji Pecah', en: 'Sprouting Seed' }, say: 'bee-jee peh-chah',
      text: { id: 'Biji pecah! Akar kecil keluar.', en: 'The seed cracks open! A tiny root comes out.' } },
    { name: { id: 'Tunas', en: 'Sprout' }, say: 'too-nahs',
      text: { id: 'Tunas wortel naik mencari matahari.', en: 'The carrot sprout grows up to find the sun.' } },
    { name: { id: 'Daun Wortel', en: 'Carrot Leaves' }, say: 'dah-oon wor-tel',
      text: { id: 'Daun wortel tumbuh seperti bulu hijau.', en: 'Carrot leaves grow like soft green feathers.' } },
    { name: { id: 'Akar Tumbuh', en: 'Root Growing' }, say: 'ah-kar toom-booh',
      text: { id: 'Ujung wortel oranye mulai terlihat!', en: 'The orange carrot top starts to peek out!' } },
    { name: { id: 'Wortel Siap', en: 'Carrot Ready' }, say: 'wor-tel see-ap',
      text: { id: 'Wortel oranye siap dipanen!', en: 'The orange carrot is ready to harvest!' } }
  ];

  var SEEDS = {
    flower: {
      label: { id: 'Bunga', en: 'Flower' },
      dom: ['stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'stage6'],
      stages: FLOWER_STAGES,
      doneHint: { id: 'Bunganya sudah mekar!', en: 'The flower has bloomed!' }
    },
    sunflower: {
      label: { id: 'Bunga Matahari', en: 'Sunflower' },
      dom: ['sunflowerStage1', 'sunflowerStage2', 'sunflowerStage3', 'sunflowerStage4', 'sunflowerStage5', 'sunflowerStage6'],
      stages: SUNFLOWER_STAGES,
      doneHint: { id: 'Bunga matahari sudah mekar!', en: 'The sunflower has bloomed!' }
    },
    tomato: {
      label: { id: 'Tomat', en: 'Tomato' },
      dom: ['tomatoStage1', 'tomatoStage2', 'tomatoStage3', 'tomatoStage4', 'tomatoStage5', 'tomatoStage6'],
      stages: TOMATO_STAGES,
      doneHint: { id: 'Tomatnya sudah matang!', en: 'The tomatoes are ripe!' }
    },
    carrot: {
      label: { id: 'Wortel', en: 'Carrot' },
      dom: ['carrotStage1', 'carrotStage2', 'carrotStage3', 'carrotStage4', 'carrotStage5', 'carrotStage6'],
      stages: CARROT_STAGES,
      doneHint: { id: 'Wortelnya siap dipanen!', en: 'The carrot is ready to harvest!' }
    }
  };

  var SEED_ORDER = ['flower', 'sunflower', 'tomato', 'carrot'];
  var PETALS = ['#e63946', '#ffd23f', '#8338ec', '#fb8500'];

  var lang = 'en';
  var theme = 'light';
  try {
    if (localStorage.getItem('littlelab.lang') === 'id') lang = 'id';
    if (localStorage.getItem('littlelab.theme') === 'dark') theme = 'dark';
  } catch (e) { /* abaikan */ }

  var seed = 'flower';
  var stage = 1;            // 1..6
  var need = 'water';       // tombol berikutnya yang menaikkan tahap
  var round = 0;            // putaran bunga (warna kelopak)
  var busy = false;
  var stageTimer = 0, canTimer = 0, beamTimer = 0;

  function $(id) { return document.getElementById(id); }
  var scene = $('scene'), can = $('can'), drops = $('drops'), beam = $('beam');
  var btnWater = $('btnWater'), btnSun = $('btnSun'), btnAgain = $('btnAgain');
  var butterflyWrap = $('butterflyWrap');
  var chips = document.querySelectorAll('.seed-chip');

  function T() { return UI[lang]; }
  function other() { return lang === 'id' ? 'en' : 'id'; }

  function speak(text) {
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = 0.85;
      u.pitch = 1.1;
      var voices = window.speechSynthesis.getVoices();
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(u.lang.slice(0, 2)) === 0) {
          u.voice = voices[i];
          break;
        }
      }
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* suara tidak tersedia */ }
  }

  function updateSeedPicker() {
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      var id = chip.getAttribute('data-seed');
      chip.setAttribute('aria-pressed', id === seed ? 'true' : 'false');
      var nameEl = chip.querySelector('.seed-chip-name');
      if (nameEl && SEEDS[id]) nameEl.textContent = SEEDS[id].label[lang];
    }
  }

  function showStage() {
    for (var s = 0; s < SEED_ORDER.length; s++) {
      var sid = SEED_ORDER[s];
      var dom = SEEDS[sid].dom;
      for (var n = 0; n < dom.length; n++) {
        var g = $(dom[n]);
        if (!g) continue;
        g.classList.toggle('show', sid === seed && n === stage - 1);
        g.classList.toggle('gone', sid === seed && n < stage - 1);
      }
    }
    var info = SEEDS[seed];
    var st = info.stages[stage - 1];
    $('stageName').textContent = st.name[lang];
    $('stageSub').textContent = st.name[other()] + ' · ' + st.say;
    $('sentence').textContent = st.text[lang];
    var dots = $('dots').children;
    for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('on', d < stage);
    var done = stage === 6;
    btnAgain.hidden = !done;
    $('care').classList.toggle('done', done);
    btnWater.classList.toggle('next', !done && need === 'water');
    btnSun.classList.toggle('next', !done && need === 'sun');
    $('hint').textContent = done ? info.doneHint[lang] : (need === 'water' ? T().hintWater : T().hintSun);
    if (butterflyWrap) butterflyWrap.classList.toggle('show', done);
    updateSeedPicker();
  }

  function cancelPending() {
    clearTimeout(stageTimer);
    clearTimeout(canTimer);
    clearTimeout(beamTimer);
    stageTimer = canTimer = beamTimer = 0;
    busy = false;
    can.classList.remove('pour');
    beam.setAttribute('opacity', '0');
    drops.innerHTML = '';
  }

  function pourWater() {
    can.classList.add('pour');
    drops.innerHTML = '';
    for (var i = 0; i < 11; i++) {
      var x = 159 + Math.random() * 20;
      var y = 120 + Math.random() * 8;
      var r = 2.5 + Math.random() * 1.4;
      var h = r * 3.1;
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', 'M' + x.toFixed(1) + ' ' + y.toFixed(1) +
        'C' + (x - r * 0.2).toFixed(1) + ' ' + (y + h * 0.35).toFixed(1) + ' ' + (x - r).toFixed(1) + ' ' + (y + h * 0.45).toFixed(1) + ' ' + (x - r).toFixed(1) + ' ' + (y + h * 0.65).toFixed(1) +
        'C' + (x - r).toFixed(1) + ' ' + (y + h * 0.95).toFixed(1) + ' ' + (x + r).toFixed(1) + ' ' + (y + h * 0.95).toFixed(1) + ' ' + (x + r).toFixed(1) + ' ' + (y + h * 0.65).toFixed(1) +
        'C' + (x + r).toFixed(1) + ' ' + (y + h * 0.45).toFixed(1) + ' ' + (x + r * 0.2).toFixed(1) + ' ' + (y + h * 0.35).toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Z');
      p.setAttribute('fill', '#8ed1ff');
      p.setAttribute('stroke', '#2f6fd6');
      p.setAttribute('stroke-width', '.6');
      p.setAttribute('stroke-opacity', '.45');
      p.setAttribute('stroke-linejoin', 'round');
      p.setAttribute('class', 'drop');
      p.style.animationDelay = (Math.random() * 0.45) + 's';
      drops.appendChild(p);
      void p.getBoundingClientRect();
      p.classList.add('fall');
    }
    clearTimeout(canTimer);
    canTimer = setTimeout(function () {
      canTimer = 0;
      can.classList.remove('pour');
    }, 1250);
  }

  function shineSun() {
    beam.setAttribute('opacity', '1');
    clearTimeout(beamTimer);
    beamTimer = setTimeout(function () {
      beamTimer = 0;
      beam.setAttribute('opacity', '0');
    }, 1250);
  }

  function care(kind) {
    if (busy || stage === 6) return;
    busy = true;
    if (kind === 'water') pourWater(); else shineSun();

    clearTimeout(stageTimer);
    if (kind === need) {
      need = need === 'water' ? 'sun' : 'water';
      stageTimer = setTimeout(function () {
        stageTimer = 0;
        stage = Math.min(6, stage + 1);
        showStage();
        speak(SEEDS[seed].stages[stage - 1].text[lang]);
        busy = false;
      }, 650);
    } else {
      // Ketuk yang sama dua kali: tetap dirayakan, petunjuk halus.
      speak(kind === 'water' ? T().cheerWater : T().cheerSun);
      $('hint').textContent = kind === 'water' ? T().cheerWater : T().cheerSun;
      stageTimer = setTimeout(function () {
        stageTimer = 0;
        showStage();
        busy = false;
      }, 900);
    }
  }

  function selectSeed(id) {
    if (!SEEDS[id]) return;
    if (id === seed) {
      speak(SEEDS[seed].stages[stage - 1].text[lang]);
      return;
    }
    cancelPending();
    seed = id;
    stage = 1;
    need = 'water';
    showStage();
    speak(SEEDS[seed].stages[0].text[lang]);
  }

  function plantAgain() {
    cancelPending();
    if (seed === 'flower') {
      round = (round + 1) % PETALS.length;
      scene.style.setProperty('--petal', PETALS[round]);
    }
    stage = 1;
    need = 'water';
    showStage();
    speak(SEEDS[seed].stages[0].text[lang]);
  }

  function applyLang() {
    var t = T();
    document.documentElement.lang = lang;
    document.title = t.title + ' · Little Lab';
    $('title').textContent = t.title;
    $('subtitle').textContent = t.subtitle;
    $('btnTheme').setAttribute('aria-label', theme === 'dark' ? t.themeToLight : t.themeToDark);
    var lbs = document.querySelectorAll('#langSwitch .lang-btn');
    for (var i = 0; i < lbs.length; i++) {
      var on = lbs[i].getAttribute('data-lang') === lang;
      lbs[i].classList.toggle('on', on);
      lbs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    $('speakLabel').textContent = t.speak;
    $('againLabel').textContent = t.again;
    $('waterLabel').textContent = t.water;
    $('sunLabel').textContent = t.sun;
    $('seedLabel').textContent = t.seedLabel;
    $('parentsTitle').textContent = t.parentsTitle;
    $('parentsText').textContent = t.parentsText;
    document.querySelector('footer').textContent = t.footer;
    showStage();
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    $('btnTheme').setAttribute('aria-label', theme === 'dark' ? UI[lang].themeToLight : UI[lang].themeToDark);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#0b1026');
  }

  // titik progres 6 tahap
  for (var i = 0; i < 6; i++) $('dots').appendChild(document.createElement('span'));
  scene.style.setProperty('--petal', PETALS[0]);

  btnWater.addEventListener('click', function () { care('water'); });
  btnSun.addEventListener('click', function () { care('sun'); });
  btnAgain.addEventListener('click', plantAgain);
  $('btnSpeak').addEventListener('click', function () { speak(SEEDS[seed].stages[stage - 1].text[lang]); });
  scene.addEventListener('click', function () { speak(SEEDS[seed].stages[stage - 1].text[lang]); });
  for (var c = 0; c < chips.length; c++) {
    (function (chip) {
      chip.addEventListener('click', function () {
        selectSeed(chip.getAttribute('data-seed'));
      });
    })(chips[c]);
  }

  $('btnTheme').addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) { /* abaikan */ }
    applyTheme();
  });
  document.getElementById('langSwitch').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (!b) return;
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) { /* abaikan */ }
    applyLang();
  });

  applyTheme();
  applyLang();
})();
