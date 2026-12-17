(function () {
  'use strict';

  var UI = {
    id: {
      title: 'Tanam & Tumbuh',
      subtitle: 'Siram dan beri sinar, bijinya tumbuh!',
      back: 'Kembali',
      themeLabel: 'Ganti tema',
      speak: 'Dengar',
      again: 'Tanam Lagi',
      water: 'Siram',
      sun: 'Sinar Matahari',
      hintWater: 'Sekarang siram airnya!',
      hintSun: 'Sekarang beri sinar matahari!',
      hintDone: 'Bunganya sudah mekar!',
      cheerWater: 'Airnya segar! Sekarang sinar matahari, ya.',
      cheerSun: 'Hangat! Sekarang siram air, ya.',
      parentsTitle: 'Untuk orang tua',
      parentsText: 'Tanaman butuh dua hal untuk tumbuh: air dan cahaya matahari — di sini anak mengetuknya bergantian, tanpa skor dan tanpa salah. Coba juga yang beneran: letakkan biji kacang hijau di kapas basah dalam gelas bening, siram sedikit tiap hari, dan amati akar serta tunasnya muncul dalam beberapa hari. Anak yang menyiram sendiri biasanya jauh lebih semangat mengamati.',
      footer: 'Dibuat untuk Besta · © 2026 Little Lab'
    },
    en: {
      title: 'Plant & Grow',
      subtitle: 'Water it and give it sunshine, watch it grow!',
      back: 'Back',
      themeLabel: 'Switch theme',
      speak: 'Listen',
      again: 'Plant Again',
      water: 'Water',
      sun: 'Sunshine',
      hintWater: 'Now give it water!',
      hintSun: 'Now give it sunshine!',
      hintDone: 'The flower has bloomed!',
      cheerWater: 'Fresh water! Now sunshine, please.',
      cheerSun: 'Warm sunshine! Now water, please.',
      parentsTitle: 'For grown-ups',
      parentsText: 'Plants need two things to grow: water and sunlight — here your child taps them in turn, with no score and no wrong answers. Try it for real too: put a mung bean on damp cotton in a clear cup, add a little water every day, and watch the root and sprout appear within a few days. Children who water it themselves are usually far more excited to observe.',
      footer: 'Made for Besta · © 2026 Little Lab'
    }
  };

  var STAGES = [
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

  var PETALS = ['#e63946', '#ffd23f', '#8338ec', '#fb8500'];

  var lang = 'id';
  var theme = 'dark';
  try {
    if (localStorage.getItem('littlelab.lang') === 'en') lang = 'en';
    if (localStorage.getItem('littlelab.theme') === 'light') theme = 'light';
  } catch (e) { /* abaikan */ }

  var stage = 1;            // 1..6
  var need = 'water';       // tombol berikutnya yang menaikkan tahap
  var round = 0;            // putaran bunga (warna kelopak)
  var busy = false;

  function $(id) { return document.getElementById(id); }
  var scene = $('scene'), can = $('can'), drops = $('drops'), beam = $('beam');
  var btnWater = $('btnWater'), btnSun = $('btnSun'), btnAgain = $('btnAgain');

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

  function showStage() {
    for (var i = 1; i <= 6; i++) {
      var g = $('stage' + i);
      g.classList.toggle('show', i === stage);
      g.classList.toggle('gone', i < stage);
    }
    var s = STAGES[stage - 1];
    $('stageName').textContent = s.name[lang];
    $('stageSub').textContent = s.name[other()] + ' · ' + s.say;
    $('sentence').textContent = s.text[lang];
    var dots = $('dots').children;
    for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('on', d < stage);
    var done = stage === 6;
    btnAgain.hidden = !done;
    $('care').classList.toggle('done', done);
    btnWater.classList.toggle('next', !done && need === 'water');
    btnSun.classList.toggle('next', !done && need === 'sun');
    $('hint').textContent = done ? T().hintDone : (need === 'water' ? T().hintWater : T().hintSun);
  }

  function pourWater() {
    can.classList.add('pour');
    drops.innerHTML = '';
    for (var i = 0; i < 12; i++) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', 148 + Math.random() * 56);
      c.setAttribute('cy', 128 + Math.random() * 18);
      c.setAttribute('r', 3.4 + Math.random() * 2.6);
      c.style.animationDelay = (Math.random() * 0.45) + 's';
      drops.appendChild(c);
      void c.getBoundingClientRect();
      c.classList.add('fall');
    }
    setTimeout(function () { can.classList.remove('pour'); }, 1250);
  }

  function shineSun() {
    beam.setAttribute('opacity', '1');
    setTimeout(function () { beam.setAttribute('opacity', '0'); }, 1250);
  }

  function care(kind) {
    if (busy || stage === 6) return;
    busy = true;
    if (kind === 'water') pourWater(); else shineSun();

    if (kind === need) {
      need = need === 'water' ? 'sun' : 'water';
      setTimeout(function () {
        stage = Math.min(6, stage + 1);
        showStage();
        speak(STAGES[stage - 1].text[lang]);
        busy = false;
      }, 650);
    } else {
      // Ketuk yang sama dua kali: tetap dirayakan, petunjuk halus.
      speak(kind === 'water' ? T().cheerWater : T().cheerSun);
      $('hint').textContent = kind === 'water' ? T().cheerWater : T().cheerSun;
      setTimeout(function () { showStage(); busy = false; }, 900);
    }
  }

  function plantAgain() {
    round = (round + 1) % PETALS.length;
    scene.style.setProperty('--petal', PETALS[round]);
    stage = 1;
    need = 'water';
    showStage();
    speak(STAGES[0].text[lang]);
  }

  function applyLang() {
    var t = T();
    document.documentElement.lang = lang;
    document.title = t.title + ' · Little Lab';
    $('title').textContent = t.title;
    $('subtitle').textContent = t.subtitle;
    $('backLabel').textContent = t.back;
    $('btnTheme').setAttribute('aria-label', t.themeLabel);
    $('btnLang').textContent = lang === 'id' ? 'EN' : 'ID';
    $('speakLabel').textContent = t.speak;
    $('againLabel').textContent = t.again;
    $('waterLabel').textContent = t.water;
    $('sunLabel').textContent = t.sun;
    $('parentsTitle').textContent = t.parentsTitle;
    $('parentsText').textContent = t.parentsText;
    document.querySelector('footer').textContent = t.footer;
    showStage();
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#0b1026');
  }

  // titik progres 6 tahap
  for (var i = 0; i < 6; i++) $('dots').appendChild(document.createElement('span'));
  scene.style.setProperty('--petal', PETALS[0]);

  btnWater.addEventListener('click', function () { care('water'); });
  btnSun.addEventListener('click', function () { care('sun'); });
  btnAgain.addEventListener('click', plantAgain);
  $('btnSpeak').addEventListener('click', function () { speak(STAGES[stage - 1].text[lang]); });
  scene.addEventListener('click', function () { speak(STAGES[stage - 1].text[lang]); });

  $('btnTheme').addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) { /* abaikan */ }
    applyTheme();
  });
  $('btnLang').addEventListener('click', function () {
    lang = other();
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) { /* abaikan */ }
    applyLang();
  });

  applyTheme();
  applyLang();
})();
