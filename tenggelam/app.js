/* Tenggelam atau Mengapung / Sink or Float — Little Lab
   Eksplorasi, bukan kuis: tidak ada skor, tidak ada benar/salah.
   Tebakan apa pun dirayakan sama; kalimat hasil memakai
   "Betul, ..." kalau tebakan cocok dan "Ternyata ..." kalau tidak. */
(function () {
  'use strict';

  /* ---------- benda (SVG hand-coded) ---------- */
  var SVG = {
    duck:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<ellipse cx="56" cy="78" rx="38" ry="27" fill="#ffd23e"/>' +
      '<path d="M24 72q-12-4-14-16 12 0 18 8Z" fill="#f4b91e"/>' +
      '<circle cx="84" cy="46" r="21" fill="#ffd23e"/>' +
      '<path d="M100 48q16 2 15 9-8 7-17 2Z" fill="#f07f13"/>' +
      '<circle cx="88" cy="42" r="3.6" fill="#26304d"/>' +
      '<circle cx="89.4" cy="40.6" r="1.2" fill="#fff"/>' +
      '<path d="M38 78q16-12 32 0-14 12-32 0Z" fill="#f4b91e"/>' +
      '<circle cx="74" cy="54" r="5.5" fill="#ffb3a0" opacity="0.85"/></svg>',
    rock:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<path d="M22 88 30 52q4-16 24-20l26-4q20 0 24 18l4 34q2 14-14 16H36q-16-1-14-8Z" fill="#8d94a6"/>' +
      '<path d="M30 52q4-16 24-20l26-4q8 0 14 5-22 4-38 14-14 8-26 5Z" fill="#aab1c2"/>' +
      '<circle cx="52" cy="66" r="4" fill="#767e90"/><circle cx="78" cy="80" r="5" fill="#767e90"/>' +
      '<circle cx="66" cy="52" r="3" fill="#767e90"/>' +
      '<circle cx="50" cy="74" r="3.2" fill="#26304d"/><circle cx="72" cy="74" r="3.2" fill="#26304d"/>' +
      '<path d="M54 86q7 5 14 0" fill="none" stroke="#26304d" stroke-width="3.4" stroke-linecap="round"/></svg>',
    leaf:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<path d="M96 22C58 26 30 52 26 92c40-4 66-32 70-70Z" fill="#3fae5a"/>' +
      '<path d="M96 22C70 48 48 70 26 92c40-4 66-32 70-70Z" fill="#57c873"/>' +
      '<path d="M92 28C68 52 48 72 30 88" fill="none" stroke="#2c7d42" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M26 92q-8 8-14 10 8 2 16-2Z" fill="#2c7d42"/>' +
      '<circle cx="58" cy="58" r="3.4" fill="#173d22"/><circle cx="74" cy="46" r="3.4" fill="#173d22"/>' +
      '<path d="M58 70q8 6 16-1" fill="none" stroke="#173d22" stroke-width="3.4" stroke-linecap="round"/></svg>',
    spoon:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<ellipse cx="46" cy="40" rx="24" ry="30" transform="rotate(-24 46 40)" fill="#c9d2e0"/>' +
      '<ellipse cx="43" cy="38" rx="16" ry="22" transform="rotate(-24 43 38)" fill="#e6edf7"/>' +
      '<rect x="56" y="58" width="13" height="52" rx="6.5" transform="rotate(-24 62 84)" fill="#aebacd"/>' +
      '<circle cx="40" cy="36" r="3" fill="#26304d"/><circle cx="54" cy="30" r="3" fill="#26304d"/>' +
      '<path d="M40 47q7 5 13-1" fill="none" stroke="#26304d" stroke-width="3.2" stroke-linecap="round"/></svg>',
    ball:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="60" r="42" fill="#ff6b6b"/>' +
      '<path d="M60 18a42 42 0 0 1 0 84 30 42 0 0 0 0-84Z" fill="#ffd23e"/>' +
      '<path d="M60 18a42 42 0 0 0 0 84 30 42 0 0 1 0-84Z" fill="#4dabf7" opacity="0.9"/>' +
      '<circle cx="60" cy="60" r="42" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="3"/>' +
      '<circle cx="44" cy="38" r="7" fill="#fff" opacity="0.55"/>' +
      '<circle cx="50" cy="62" r="3.4" fill="#26304d"/><circle cx="70" cy="62" r="3.4" fill="#26304d"/>' +
      '<path d="M52 74q8 6 16 0" fill="none" stroke="#26304d" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="40" cy="72" r="5" fill="#ffb3a0" opacity="0.8"/><circle cx="80" cy="72" r="5" fill="#ffb3a0" opacity="0.8"/></svg>',
    key:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="40" cy="42" r="24" fill="none" stroke="#e8a91c" stroke-width="11"/>' +
      '<rect x="54" y="56" width="12" height="52" rx="6" transform="rotate(-38 60 82)" fill="#e8a91c"/>' +
      '<rect x="76" y="86" width="18" height="10" rx="4" transform="rotate(-38 85 91)" fill="#e8a91c"/>' +
      '<rect x="66" y="100" width="15" height="10" rx="4" transform="rotate(-38 73 105)" fill="#e8a91c"/>' +
      '<circle cx="33" cy="38" r="3" fill="#26304d"/><circle cx="47" cy="38" r="3" fill="#26304d"/>' +
      '<path d="M34 49q6 4 12 0" fill="none" stroke="#26304d" stroke-width="3.2" stroke-linecap="round"/></svg>',
    boat:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<path d="M60 18 60 66 96 66Z" fill="#fff"/>' +
      '<path d="M54 30 54 66 26 66Z" fill="#e6edf7"/>' +
      '<path d="M14 72h92l-14 24H30Z" fill="#4dabf7"/>' +
      '<path d="M14 72h92l-5 9H19Z" fill="#74c0fc"/>' +
      '<circle cx="50" cy="84" r="3.2" fill="#123a5c"/><circle cx="68" cy="84" r="3.2" fill="#123a5c"/>' +
      '<path d="M52 92q7 5 14 0" fill="none" stroke="#123a5c" stroke-width="3.2" stroke-linecap="round"/></svg>',
    coin:
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="60" r="42" fill="#f4b91e"/>' +
      '<circle cx="60" cy="60" r="42" fill="none" stroke="#d99a06" stroke-width="4"/>' +
      '<circle cx="60" cy="60" r="33" fill="none" stroke="#ffd23e" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<path d="M60 34l5.5 11.5L78 47l-9.2 8.6L71 68 60 61.6 49 68l2.2-12.4L42 47l12.5-1.5Z" fill="#d99a06" opacity="0.55"/>' +
      '<circle cx="48" cy="66" r="3.4" fill="#5c4300"/><circle cx="72" cy="66" r="3.4" fill="#5c4300"/>' +
      '<path d="M52 78q8 6 16 0" fill="none" stroke="#5c4300" stroke-width="3.4" stroke-linecap="round"/></svg>'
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
