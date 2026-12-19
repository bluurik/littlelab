(function () {
  'use strict';

  var UI = {
    id: {
      title: 'Hujan dari Mana?',
      subtitle: 'Ikuti perjalanan air, dari matahari sampai hujan!',
      back: 'Kembali',
      themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap',
      speak: 'Dengar',
      next: 'Lanjut',
      again: 'Lagi!',
      hintNext: 'Ketuk Lanjut, ya!',
      hintDone: 'Airnya berputar terus. Mau lagi?',
      parentsTitle: 'Untuk orang tua',
      parentsText: 'Air di bumi berputar terus dalam siklus yang sama: matahari memanaskan air, uapnya naik dan berkumpul jadi awan, lalu turun lagi sebagai hujan, air yang sama, berulang-ulang. Hujan bukan awan yang bocor, melainkan titik-titik air kecil di awan yang makin berat sampai jatuh. Ajak anak melihat genangan setelah hujan, atau uap yang naik dari air hangat dari jauh, selalu dengan pengawasan, dan jangan dekat-dekat air panas.',
      footer: 'Dibuat untuk Besta · © 2026 Little Lab'
    },
    en: {
      title: 'Where Does Rain Come From?',
      subtitle: 'Follow the water, from the Sun to the rain!',
      back: 'Back',
      themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
      speak: 'Listen',
      next: 'Next',
      again: 'Again!',
      hintNext: 'Tap Next!',
      hintDone: 'The water goes round and round. Again?',
      parentsTitle: 'For grown-ups',
      parentsText: 'Water on Earth goes round and round in the same cycle: the Sun warms the water, vapor rises and gathers into clouds, then falls again as rain, the same water, over and over. Rain is not a leaking cloud; the tiny droplets in the cloud grow heavier until they fall. Let your child look at puddles after rain, or watch steam rising from warm water from a distance, always supervised, and never close to hot water.',
      footer: 'Made for Besta · © 2026 Little Lab'
    }
  };

  var STAGES = [
    { name: { id: 'Matahari', en: 'Sun' }, say: 'mah-tah-HAH-ree',
      text: { id: 'Matahari memanaskan air.', en: 'The Sun warms the water.' } },
    { name: { id: 'Uap', en: 'Vapor' }, say: 'oo-AHP',
      text: { id: 'Air berubah jadi uap, naik ke langit.', en: 'Water turns into vapor and rises.' } },
    { name: { id: 'Awan Besar', en: 'Big Cloud' }, say: 'AH-wahn beh-SAHR',
      text: { id: 'Uap berkumpul jadi awan besar.', en: 'Vapor gathers into a big cloud.' } },
    { name: { id: 'Hujan', en: 'Rain' }, say: 'HOO-jahn',
      text: { id: 'Awan penuh! Hujan turun!', en: 'The cloud is full! Rain falls!' } },
    { name: { id: 'Genangan', en: 'Puddle' }, say: 'geh-NAH-ngahn',
      text: { id: 'Air kembali ke tanah. Bunga senang!', en: 'Water returns to the ground. The flower is happy!' } }
  ];

  var lang = 'en';
  var theme = 'light';
  try {
    if (localStorage.getItem('littlelab.lang') === 'id') lang = 'id';
    if (localStorage.getItem('littlelab.theme') === 'dark') theme = 'dark';
  } catch (e) { /* abaikan */ }

  var stage = 1;            // 1..5

  function $(id) { return document.getElementById(id); }
  var scene = $('scene'), btnNext = $('btnNext');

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

  // titik-titik uap yang naik dari air ke awan
  (function buildVapor() {
    var g = $('vapor');
    var xs = [104, 132, 158, 184, 210, 236, 120, 172, 224, 146, 198, 254];
    for (var i = 0; i < xs.length; i++) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', xs[i]);
      c.setAttribute('cy', 262);
      c.setAttribute('r', 5 + (i % 3) * 2.2);
      c.style.animationDelay = (i * 0.24) + 's';
      g.appendChild(c);
    }
  })();

  // tetes hujan dari awan ke genangan
  (function buildRain() {
    var g = $('rain');
    for (var i = 0; i < 16; i++) {
      var x = 168 + i * 8.4 + (i % 2) * 3;
      var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x);
      line.setAttribute('y1', 116);
      line.setAttribute('x2', x - 5);
      line.setAttribute('y2', 134);
      line.style.animationDelay = ((i * 0.13) % 0.85) + 's';
      g.appendChild(line);
    }
  })();

  function showStage() {
    scene.dataset.stage = String(stage);
    var s = STAGES[stage - 1];
    $('stageName').textContent = s.name[lang];
    $('stageSub').textContent = s.name[other()] + ' · ' + s.say;
    $('sentence').textContent = s.text[lang];
    var dots = $('dots').children;
    for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('on', d < stage);
    var done = stage === 5;
    $('nextLabel').textContent = done ? T().again : T().next;
    scene.setAttribute('aria-label', done ? T().again : T().next);
    $('hint').textContent = done ? T().hintDone : T().hintNext;
  }

  function advance() {
    stage = stage === 5 ? 1 : stage + 1;
    showStage();
    speak(STAGES[stage - 1].text[lang]);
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

  // titik progres 5 tahap
  for (var i = 0; i < 5; i++) $('dots').appendChild(document.createElement('span'));

  btnNext.addEventListener('click', advance);
  scene.addEventListener('click', advance);
  scene.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); }
  });
  $('btnSpeak').addEventListener('click', function () { speak(STAGES[stage - 1].text[lang]); });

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
