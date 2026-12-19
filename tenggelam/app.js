/* Tenggelam atau Mengapung / Sink or Float — Little Lab
   Eksplorasi, bukan kuis: tidak ada skor, tidak ada benar/salah.
   Tebakan apa pun dirayakan sama; kalimat hasil memakai
   "Betul, ..." kalau tebakan cocok dan "Ternyata ..." kalau tidak. */
(function () {
  'use strict';

  /* ---------- benda (file SVG dekoratif di svg/; animasi gerak di wrapper .obj) ---------- */
  var SVG = {
    duck: '<img src="svg/bebek-karet.svg" alt="" aria-hidden="true" draggable="false">',
    rock: '<img src="svg/batu.svg" alt="" aria-hidden="true" draggable="false">',
    leaf: '<img src="svg/daun.svg" alt="" aria-hidden="true" draggable="false">',
    spoon: '<img src="svg/sendok.svg" alt="" aria-hidden="true" draggable="false">',
    ball: '<img src="svg/bola.svg" alt="" aria-hidden="true" draggable="false">',
    key: '<img src="svg/kunci.svg" alt="" aria-hidden="true" draggable="false">',
    boat: '<img src="svg/perahu-kertas.svg" alt="" aria-hidden="true" draggable="false">',
    coin: '<img src="svg/koin.svg" alt="" aria-hidden="true" draggable="false">'
  };

  var OBJECTS = [
    { id: 'duck', floats: true,
      name: { id: 'Bebek Karet', en: 'Rubber Duck' },
      pron: { id: 'bebek karet', en: 'RUB-er duk' },
      sentence: { id: 'Bebek karet mengapung!', en: 'The rubber duck floats!' } },
    { id: 'rock', floats: false,
      name: { id: 'Batu', en: 'Rock' },
      pron: { id: 'batu', en: 'rok' },
      sentence: { id: 'Batu tenggelam!', en: 'The rock sinks!' } },
    { id: 'leaf', floats: true,
      name: { id: 'Daun', en: 'Leaf' },
      pron: { id: 'daun', en: 'leef' },
      sentence: { id: 'Daun mengapung!', en: 'The leaf floats!' } },
    { id: 'spoon', floats: false,
      name: { id: 'Sendok Logam', en: 'Metal Spoon' },
      pron: { id: 'sendok logam', en: 'MET-al spoon' },
      sentence: { id: 'Sendok logam tenggelam!', en: 'The metal spoon sinks!' } },
    { id: 'ball', floats: true,
      name: { id: 'Bola Plastik', en: 'Plastic Ball' },
      pron: { id: 'bola plastik', en: 'PLAS-tik bawl' },
      sentence: { id: 'Bola plastik mengapung!', en: 'The plastic ball floats!' } },
    { id: 'key', floats: false,
      name: { id: 'Kunci Logam', en: 'Metal Key' },
      pron: { id: 'kunci logam', en: 'MET-al kee' },
      sentence: { id: 'Kunci logam tenggelam!', en: 'The metal key sinks!' } },
    { id: 'boat', floats: true,
      name: { id: 'Perahu Kertas', en: 'Paper Boat' },
      pron: { id: 'perahu kertas', en: 'PAY-per boht' },
      sentence: { id: 'Perahu kertas mengapung!', en: 'The paper boat floats!' } },
    { id: 'coin', floats: false,
      name: { id: 'Koin', en: 'Coin' },
      pron: { id: 'koin', en: 'koyn' },
      sentence: { id: 'Koin tenggelam!', en: 'The coin sinks!' } }
  ];

  var UI = {
    id: {
      title: 'Tenggelam atau Mengapung',
      lead: 'Tebak dulu, lalu jatuhkan ke air!',
      question: 'Menurutmu, benda ini akan…',
      float: 'Mengapung',
      sink: 'Tenggelam',
      next: 'Benda Berikutnya',
      yes: 'Betul, ',
      wow: 'Ternyata ',
      sayLabel: 'Dengarkan kalimatnya',
      pickLabel: 'Pilih benda',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      grownTitle: 'Untuk orang tua',
      grownText: 'Benda yang ringan dan berisi banyak udara (bebek karet, bola plastik, perahu kertas) bisa mengapung karena air mendorongnya ke atas. Benda yang padat dan berat untuk ukurannya (batu, sendok logam, kunci, koin) tenggelam ke dasar. Tidak ada tebakan yang salah di sini — anak sedang belajar memprediksi, persis seperti ilmuwan. Seru juga dicoba beneran di bak mandi atau baskom, selalu dengan pengawasan orang dewasa, dan jauhkan benda kecil seperti koin dan kunci dari mulut anak.',
      foot: 'Dibuat untuk Besta 💛 · © 2026 Little Lab'
    },
    en: {
      title: 'Sink or Float',
      lead: 'Guess first, then drop it in the water!',
      question: 'What do you think it will do?',
      float: 'Float',
      sink: 'Sink',
      next: 'Next Object',
      yes: "That's right, ",
      wow: 'Look, ',
      sayLabel: 'Listen to the sentence',
      pickLabel: 'Pick an object',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      grownTitle: 'For grown-ups',
      grownText: 'Light objects full of air (a rubber duck, a plastic ball, a paper boat) can float because the water pushes them up. Dense, heavy-for-their-size objects (a rock, a metal spoon, a key, a coin) sink to the bottom. There are no wrong guesses here — your child is learning to predict, just like a scientist. It is fun to try for real in the bath or a basin, always with a grown-up watching, and keep small objects like coins and keys away from little mouths.',
      foot: 'Made for Besta 💛 · © 2026 Little Lab'
    }
  };

  /* ---------- state ---------- */
  var lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  var index = 0;
  var phase = 'ready'; /* ready | dropped */
  var lastGuess = null;
  var timers = [];

  var el = {};
  ['brandText', 'lead', 'btnTheme', 'obj', 'objName', 'question', 'btnFloat', 'btnSink',
   'floatText', 'sinkText', 'result', 'resultText', 'btnSay', 'btnNext', 'nextText',
   'minis', 'grownTitle', 'grownText', 'foot', 'ripples', 'bubbles'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));

  function T() { return UI[lang]; }
  function current() { return OBJECTS[index]; }

  /* ---------- suara ---------- */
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

  function resultSentence() {
    var o = current();
    var base = o.sentence[lang];
    var prefix = lastGuess === o.floats ? T().yes : T().wow;
    /* sesudah "Betul, / Ternyata / Look," huruf pertama kalimat kecil */
    return prefix + base.charAt(0).toLowerCase() + base.slice(1);
  }

  /* ---------- efek air ---------- */
  function splash() {
    el.ripples.innerHTML = '<span></span><span></span><span></span>';
    el.ripples.classList.remove('go');
    void el.ripples.offsetWidth;
    el.ripples.classList.add('go');
  }
  function bubbles() {
    el.bubbles.innerHTML = '';
    for (var i = 0; i < 12; i++) {
      var s = document.createElement('span');
      var size = 6 + Math.random() * 12;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (38 + Math.random() * 24) + '%';
      s.style.animationDelay = (Math.random() * 0.7) + 's';
      el.bubbles.appendChild(s);
    }
    el.bubbles.classList.remove('go');
    void el.bubbles.offsetWidth;
    el.bubbles.classList.add('go');
  }

  /* ---------- alur main ---------- */
  function showObject(i) {
    index = ((i % OBJECTS.length) + OBJECTS.length) % OBJECTS.length;
    phase = 'ready';
    lastGuess = null;
    timers.forEach(clearTimeout);
    timers = [];
    var o = current();
    el.obj.innerHTML = SVG[o.id];
    el.obj.className = 'obj ready';
    el.ripples.classList.remove('go');
    el.bubbles.classList.remove('go');
    el.result.hidden = true;
    el.btnFloat.disabled = false;
    el.btnSink.disabled = false;
    el.btnFloat.classList.remove('picked');
    el.btnSink.classList.remove('picked');
    renderName();
    renderMinis();
  }

  function guess(guessFloats) {
    if (phase !== 'ready') return;
    phase = 'dropped';
    lastGuess = guessFloats;
    var o = current();
    el.btnFloat.disabled = true;
    el.btnSink.disabled = true;
    (guessFloats ? el.btnFloat : el.btnSink).classList.add('picked');

    el.obj.classList.remove('ready');
    void el.obj.offsetWidth;
    el.obj.classList.add(o.floats ? 'floating' : 'sunk');

    timers.push(setTimeout(splash, o.floats ? 650 : 800));
    if (!o.floats) timers.push(setTimeout(bubbles, 900));

    var text = resultSentence();
    el.resultText.textContent = text;
    timers.push(setTimeout(function () {
      el.result.hidden = false;
      speak(text);
    }, o.floats ? 1000 : 1500));
  }

  /* ---------- render teks ---------- */
  function renderName() {
    var o = current();
    var other = lang === 'en' ? 'id' : 'en';
    el.objName.innerHTML = '';
    el.objName.appendChild(document.createTextNode(o.name[lang] + ' '));
    var pron = document.createElement('span');
    pron.className = 'pron';
    pron.textContent = '(' + o.name[other] + ' · ' + o.pron[lang] + ')';
    el.objName.appendChild(pron);
  }

  function renderMinis() {
    el.minis.innerHTML = '';
    OBJECTS.forEach(function (o, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mini' + (i === index ? ' on' : '');
      b.setAttribute('aria-label', o.name[lang]);
      b.title = o.name[lang];
      b.innerHTML = SVG[o.id];
      b.addEventListener('click', function () { showObject(i); });
      el.minis.appendChild(b);
    });
  }

  function applyLang() {
    var t = T();
    document.documentElement.lang = lang;
    document.title = t.title + ' · Little Lab';
    el.brandText.textContent = t.title;
    el.lead.textContent = t.lead;
    el.question.textContent = t.question;
    el.floatText.textContent = t.float;
    el.sinkText.textContent = t.sink;
    el.nextText.textContent = t.next;
    el.btnSay.setAttribute('aria-label', t.sayLabel);
    el.btnSay.title = t.sayLabel;
    el.minis.setAttribute('aria-label', t.pickLabel);
    el.grownTitle.textContent = t.grownTitle;
    el.grownText.textContent = t.grownText;
    el.foot.textContent = t.foot;
    langBtns.forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyThemeLabel();
    renderName();
    renderMinis();
    if (phase === 'dropped') el.resultText.textContent = resultSentence();
  }

  function applyThemeLabel() {
    var light = document.documentElement.dataset.theme === 'light';
    var label = light ? T().themeToDark : T().themeToLight;
    el.btnTheme.setAttribute('aria-label', label);
    el.btnTheme.title = label;
  }

  /* ---------- event ---------- */
  el.btnFloat.addEventListener('click', function () { guess(true); });
  el.btnSink.addEventListener('click', function () { guess(false); });
  el.btnNext.addEventListener('click', function () { showObject(index + 1); });
  el.btnSay.addEventListener('click', function () { speak(resultSentence()); });
  el.obj.addEventListener('click', function () { speak(current().name[lang] + '!'); });

  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang === 'en' ? 'en' : 'id';
      try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
      applyLang();
    });
  });

  el.btnTheme.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('littlelab.theme', next); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'light' ? '#f7f3ea' : '#05081a');
    applyThemeLabel();
  });

  if (window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = function () {};
  }

  showObject(0);
  applyLang();
})();
