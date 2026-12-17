/* ============================================================
   Bentuk di Sekitar Kita — Little Lab
   Mengenal 8 bentuk dasar lewat benda di sekitar kita.

   - Ketuk bentuk besar atau tombol speaker untuk mendengar nama.
   - Contoh benda dan kalimatnya ada di kartu "Di sekitar kita".
   - Panah / geser / keyboard / pemilih bentuk untuk pindah.
   - Mode Dark / Light dan bahasa Indonesia / English,
     tersimpan di localStorage ('littlelab.theme', 'littlelab.lang').

   Tanpa file audio, tanpa library, tanpa akun. Dibuat untuk Besta.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------- */
  /* 1. DATA                                                    */
  /* ---------------------------------------------------------- */
  var SHAPES = [
    {
      name: { id: 'Lingkaran', en: 'Circle' },
      example: { id: 'Roda', en: 'Wheel' },
      sentence: {
        id: 'Roda berbentuk lingkaran.',
        en: 'A wheel is a circle.'
      },
      fact: {
        id: 'Lingkaran itu bulat penuh dan tidak punya sudut. Roda berbentuk lingkaran supaya bisa berputar.',
        en: 'A circle is perfectly round and has no corners. Wheels are circles so they can roll.'
      },
      fill: '#ffd479',
      art: '<circle class="fill" cx="60" cy="60" r="42" /><path class="shine" d="M35 46c5-10 14-17 25-19" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<circle cx="60" cy="60" r="41" fill="#3f4a75" stroke="var(--ink)" stroke-width="4" />' +
        '<circle cx="60" cy="60" r="25" fill="#8ed1ff" stroke="var(--ink)" stroke-width="4" />' +
        '<path d="M60 35v50M35 60h50" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" />' +
        '<circle cx="60" cy="60" r="7" fill="#ffd479" stroke="var(--ink)" stroke-width="3" />' +
        '</svg>'
    },
    {
      name: { id: 'Persegi', en: 'Square' },
      example: { id: 'Kotak', en: 'Box' },
      sentence: {
        id: 'Kotak hadiah ini berbentuk persegi.',
        en: 'This gift box is a square.'
      },
      fact: {
        id: 'Persegi punya empat sisi yang sama panjang dan empat sudut yang sama besar.',
        en: 'A square has four equal sides and four corners that are the same size.'
      },
      fill: '#8ed1ff',
      art: '<rect class="fill" x="22" y="22" width="76" height="76" rx="8" /><path class="shine" d="M35 36h22" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<rect x="26" y="40" width="68" height="64" rx="7" fill="#8ed1ff" stroke="var(--ink)" stroke-width="4" />' +
        '<rect x="20" y="25" width="80" height="20" rx="6" fill="#ffd479" stroke="var(--ink)" stroke-width="4" />' +
        '<rect x="54" y="25" width="12" height="79" fill="#ff8fa3" stroke="var(--ink)" stroke-width="3" />' +
        '<path d="M60 25c-12-14-26-9-20 0 4 5 12 4 20 0Zm0 0c12-14 26-9 20 0-4 5-12 4-20 0Z" fill="#ff8fa3" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round" />' +
        '</svg>'
    },
    {
      name: { id: 'Segitiga', en: 'Triangle' },
      example: { id: 'Atap', en: 'Roof' },
      sentence: {
        id: 'Atap rumah berbentuk segitiga.',
        en: 'A roof is a triangle.'
      },
      fact: {
        id: 'Segitiga punya tiga sisi dan tiga sudut.',
        en: 'A triangle has three sides and three corners.'
      },
      fill: '#7ee0b2',
      art: '<path class="fill" d="M60 18 102 96H18Z" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<rect x="30" y="66" width="60" height="38" rx="5" fill="#ffd479" stroke="var(--ink)" stroke-width="4" />' +
        '<path d="M14 66 60 22l46 44Z" fill="#ff9d76" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" />' +
        '<rect x="51" y="79" width="18" height="25" rx="3" fill="#8ed1ff" stroke="var(--ink)" stroke-width="3" />' +
        '</svg>'
    },
    {
      name: { id: 'Persegi Panjang', en: 'Rectangle' },
      example: { id: 'Pintu', en: 'Door' },
      sentence: {
        id: 'Pintu berbentuk persegi panjang.',
        en: 'A door is a rectangle.'
      },
      fact: {
        id: 'Persegi panjang punya empat sisi: dua sisi panjang dan dua sisi pendek.',
        en: 'A rectangle has four sides: two long sides and two short sides.'
      },
      fill: '#ff9d76',
      art: '<rect class="fill" x="14" y="34" width="92" height="52" rx="8" /><path class="shine" d="M28 47h24" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<rect x="38" y="16" width="44" height="88" rx="6" fill="#ff9d76" stroke="var(--ink)" stroke-width="4" />' +
        '<rect x="45" y="26" width="30" height="28" rx="3" fill="none" stroke="var(--ink)" stroke-width="3" />' +
        '<rect x="45" y="62" width="30" height="30" rx="3" fill="none" stroke="var(--ink)" stroke-width="3" />' +
        '<circle cx="73" cy="60" r="3.5" fill="#ffd479" stroke="var(--ink)" stroke-width="2.5" />' +
        '</svg>'
    },
    {
      name: { id: 'Oval', en: 'Oval' },
      example: { id: 'Telur', en: 'Egg' },
      sentence: {
        id: 'Telur ayam berbentuk oval.',
        en: 'An egg is oval.'
      },
      fact: {
        id: 'Oval itu seperti lingkaran yang ditarik memanjang.',
        en: 'An oval is like a circle stretched out long.'
      },
      fill: '#c3b5ff',
      art: '<ellipse class="fill" cx="60" cy="60" rx="48" ry="33" /><path class="shine" d="M31 51c4-8 11-13 20-15" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<ellipse cx="60" cy="62" rx="33" ry="43" fill="#fff3df" stroke="var(--ink)" stroke-width="4" />' +
        '<path d="M42 42c4-9 11-14 19-15" fill="none" stroke="#ffd479" stroke-width="5" stroke-linecap="round" />' +
        '<circle cx="77" cy="74" r="3" fill="#ffd479" opacity=".85" />' +
        '<circle cx="49" cy="82" r="2.4" fill="#ffd479" opacity=".75" />' +
        '</svg>'
    },
    {
      name: { id: 'Bintang', en: 'Star' },
      example: { id: 'Bintang Laut', en: 'Starfish' },
      sentence: {
        id: 'Bintang laut berbentuk bintang.',
        en: 'A starfish is shaped like a star.'
      },
      fact: {
        id: 'Bentuk bintang punya lima ujung runcing. Bintang laut hidup di laut dan bukan ikan.',
        en: 'A star shape has five pointed tips. Starfish live in the sea and are not fish.'
      },
      fill: '#ffd479',
      art: '<path class="fill" d="M60 14 73.8 43.6 106 48 82.5 70.5 88 102 60 87 32 102 37.5 70.5 14 48 46.2 43.6Z" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<path d="M60 17 73 45 104 49 81 70 87 101 60 86 33 101 39 70 16 49 47 45Z" fill="#ff9d76" stroke="var(--ink)" stroke-width="9" stroke-linejoin="round" />' +
        '<path d="M60 17 73 45 104 49 81 70 87 101 60 86 33 101 39 70 16 49 47 45Z" fill="#ff9d76" stroke="none" />' +
        '<circle cx="50" cy="54" r="3" fill="var(--ink)" />' +
        '<circle cx="70" cy="54" r="3" fill="var(--ink)" />' +
        '<path d="M53 65c4 4 10 4 14 0" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" />' +
        '</svg>'
    },
    {
      name: { id: 'Hati', en: 'Heart' },
      example: { id: 'Daun', en: 'Leaf' },
      sentence: {
        id: 'Daun ini berbentuk hati.',
        en: 'This leaf is shaped like a heart.'
      },
      fact: {
        id: 'Bentuk hati punya dua lengkungan di atas dan satu ujung runcing di bawah. Beberapa daun memang berbentuk hati.',
        en: 'A heart shape has two rounded bumps on top and one pointed tip at the bottom. Some leaves are heart-shaped.'
      },
      fill: '#ff8fa3',
      art: '<path class="fill" d="M60 102C29 81 15 62 15 44 15 27 27 17 42 17c8 0 14 4 18 10 4-6 10-10 18-10 15 0 27 10 27 27 0 18-14 37-45 58Z" /><path class="shine" d="M30 34c4-5 9-7 15-6" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<path d="M60 104C54 94 24 80 24 52 24 34 37 20 56 20c6 0 11 2 16 6 5-4 10-6 16-6 19 0 32 14 32 32 0 28-30 42-36 52-2 4-8 4-10 0Z" fill="#7ee0b2" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" />' +
        '<path d="M60 104c-2-16-2-34 0-52" fill="none" stroke="#1f6b4a" stroke-width="4" stroke-linecap="round" />' +
        '<path d="M60 82 40 68M60 70 43 56M60 82l20-14M60 70l17-14" fill="none" stroke="#1f6b4a" stroke-width="3.4" stroke-linecap="round" />' +
        '</svg>'
    },
    {
      name: { id: 'Setengah Lingkaran', en: 'Semicircle' },
      example: { id: 'Semangka', en: 'Watermelon' },
      sentence: {
        id: 'Potongan semangka berbentuk setengah lingkaran.',
        en: 'A watermelon slice is a semicircle.'
      },
      fact: {
        id: 'Setengah lingkaran adalah separuh dari lingkaran.',
        en: 'A semicircle is half of a circle.'
      },
      fill: '#a7e26e',
      art: '<path class="fill" d="M12 82A48 48 0 0 1 108 82Z" /><path class="shine" d="M33 75c4-16 15-28 31-31" />',
      exampleArt: '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<path d="M14 78a46 46 0 0 1 92 0Z" fill="#ff5d73" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" />' +
        '<path d="M14 78a46 46 0 0 1 92 0" fill="none" stroke="#5fcf6a" stroke-width="10" stroke-linecap="round" />' +
        '<path d="M22 78a38 38 0 0 1 76 0" fill="none" stroke="#fff6e5" stroke-width="4" />' +
        '<ellipse cx="48" cy="58" rx="3.2" ry="4.4" fill="var(--ink)" transform="rotate(-20 48 58)" />' +
        '<ellipse cx="70" cy="62" rx="3.2" ry="4.4" fill="var(--ink)" transform="rotate(18 70 62)" />' +
        '<ellipse cx="60" cy="44" rx="3.2" ry="4.4" fill="var(--ink)" />' +
        '</svg>'
    }
  ];

  var UI = {
    id: {
      brand: 'Bentuk di Sekitar Kita',
      langLabel: 'Bahasa',
      stageLabel: 'Panggung bentuk',
      minisLabel: 'Pilih bentuk',
      lead: 'Kenali bentuk-bentuk di sekitarmu.',
      shapeTap: function (name) { return 'Ketuk ' + name; },
      say: function (name) { return 'Dengarkan ' + name; },
      sayLabel: 'Dengar',
      minisPick: function (name) { return 'Pilih bentuk ' + name; },
      exampleKicker: 'Di sekitar kita',
      sayExample: function (word) { return 'Dengarkan contoh: ' + word; },
      prev: 'Bentuk sebelumnya',
      next: 'Bentuk berikutnya',
      themeLight: 'Ganti ke mode terang',
      themeDark: 'Ganti ke mode gelap',
      hint: 'Geser atau ketuk panah untuk pindah bentuk',
      creditLead: 'Dibuat untuk',
      title: 'Bentuk di Sekitar Kita · Little Lab',
      metaDesc: 'Bentuk di Sekitar Kita — kenali 8 bentuk dasar dan temukan contohnya di sekitar kita: roda, kotak, atap, pintu, telur, bintang laut, daun, dan semangka. Nama Indonesia/English, suara pengucapan, mode terang/gelap. Tanpa iklan dan tanpa akun. Dibuat untuk Besta.'
    },
    en: {
      brand: 'Shapes Around Us',
      langLabel: 'Language',
      stageLabel: 'Shape stage',
      minisLabel: 'Choose a shape',
      lead: 'Spot the shapes all around you.',
      shapeTap: function (name) { return 'Tap the ' + name.toLowerCase(); },
      say: function (name) { return 'Listen to ' + name; },
      sayLabel: 'Listen',
      minisPick: function (name) { return 'Choose the ' + name.toLowerCase(); },
      exampleKicker: 'Around us',
      sayExample: function (word) { return 'Listen to the example: ' + word; },
      prev: 'Previous shape',
      next: 'Next shape',
      themeLight: 'Switch to light mode',
      themeDark: 'Switch to dark mode',
      hint: 'Swipe or tap the arrows to change shape',
      creditLead: 'Made for',
      title: 'Shapes Around Us · Little Lab',
      metaDesc: 'Shapes Around Us — learn 8 basic shapes and find examples around you: wheel, box, roof, door, egg, starfish, leaf, and watermelon. Indonesian/English names, pronunciation, light/dark mode. No ads and no account. Made for Besta.'
    }
  };

  /* ---------------------------------------------------------- */
  /* 2. ELEMEN & STATE                                          */
  /* ---------------------------------------------------------- */
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }

  var lang = root.dataset.lang === 'en' ? 'en' : 'id';
  var idx = 0;
  var shapeBtns = [];
  var popTimer = null;

  var stageEl = $('stage');
  var shapeBtn = $('shapeBtn');
  var shapeSvg = $('shapeSvg');
  var minisEl = $('minis');

  /* ---------------------------------------------------------- */
  /* 3. SUARA (Web Speech API)                                  */
  /* ---------------------------------------------------------- */
  var canSpeak = typeof window.speechSynthesis !== 'undefined' && !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function';
  var BCP47 = { id: 'id-ID', en: 'en-US' };
  var activeSayBtn = null;

  if (!canSpeak) root.classList.add('no-tts');

  function findVoice(code) {
    if (!canSpeak) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var want = (BCP47[code] || code).toLowerCase();
    var norm = function (v) { return String(v.lang || '').replace('_', '-').toLowerCase(); };
    return voices.find(function (v) { return norm(v) === want; }) ||
      voices.find(function (v) { return norm(v).startsWith(code + '-'); }) ||
      voices.find(function (v) { return norm(v).startsWith(code); }) ||
      null;
  }

  function clearSayState() {
    if (activeSayBtn) activeSayBtn.classList.remove('speaking');
    activeSayBtn = null;
  }

  function stopSpeech() {
    if (canSpeak) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
    }
    clearSayState();
  }

  function speakText(text, code, btn) {
    if (!canSpeak || !text) return false;
    stopSpeech();
    try {
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = BCP47[code] || code;
      utter.rate = 0.84;
      utter.pitch = code === 'id' ? 1.04 : 1;
      var voice = findVoice(code);
      if (voice) utter.voice = voice;

      if (btn) {
        activeSayBtn = btn;
        btn.classList.add('speaking');
      }
      var done = function () {
        if (activeSayBtn === btn) clearSayState();
      };
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      clearSayState();
      return false;
    }
  }

  /* ---------------------------------------------------------- */
  /* 4. BANGUN PEMILIH BENTUK SEKALI (fokus terjaga)            */
  /* ---------------------------------------------------------- */
  function buildMinis() {
    for (var k = 0; k < SHAPES.length; k++) {
      (function (index) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'mini';
        b.dataset.index = String(index);
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + SHAPES[index].art + '</svg>';
        b.addEventListener('click', function () { go(index); });
        minisEl.appendChild(b);
        shapeBtns.push(b);
      })(k);
    }
  }

  /* ---------------------------------------------------------- */
  /* 5. RENDER                                                  */
  /* ---------------------------------------------------------- */
  function render() {
    var t = UI[lang];
    var item = SHAPES[idx];
    var other = lang === 'id' ? 'en' : 'id';
    var name = item.name[lang];
    var exampleWord = item.example[lang];
    var sayLabel = t.say(name);
    var exLabel = t.sayExample(exampleWord);

    shapeBtn.style.setProperty('--shape-fill', item.fill);
    shapeSvg.innerHTML = item.art;
    shapeBtn.setAttribute('aria-label', t.shapeTap(name));

    $('shapeWord').textContent = name;
    $('shapeOther').textContent = '(' + item.name[other] + ')';
    $('shapeCount').textContent = (idx + 1) + ' / ' + SHAPES.length;
    $('sayLabel').textContent = t.sayLabel;
    $('btnSay').setAttribute('aria-label', sayLabel);
    $('btnSay').title = sayLabel;

    $('exampleKicker').textContent = t.exampleKicker;
    $('exampleWord').textContent = exampleWord;
    $('exampleOther').textContent = '(' + item.example[other] + ')';
    $('exampleSentence').textContent = item.sentence[lang];
    $('exampleArt').innerHTML = item.exampleArt;
    $('btnSayExample').setAttribute('aria-label', exLabel);
    $('btnSayExample').title = exLabel;

    $('btnPrev').setAttribute('aria-label', t.prev);
    $('btnNext').setAttribute('aria-label', t.next);
    $('fact').textContent = item.fact[lang];

    for (var k = 0; k < shapeBtns.length; k++) {
      var b = shapeBtns[k];
      var on = k === idx;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', t.minisPick(SHAPES[k].name[lang]));
    }
  }

  /* ---------------------------------------------------------- */
  /* 6. BAHASA, TEMA, NAVIGASI, INTERAKSI                       */
  /* ---------------------------------------------------------- */
  function updateThemeLabel() {
    var dark = root.dataset.theme !== 'light';
    var label = dark ? UI[lang].themeLight : UI[lang].themeDark;
    $('btnTheme').setAttribute('aria-label', label);
    $('btnTheme').title = label;
  }

  function applyLang() {
    var t = UI[lang];
    root.lang = lang;
    root.dataset.lang = lang;
    document.title = t.title;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t.metaDesc);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.metaDesc);

    var appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) appleTitle.setAttribute('content', t.brand);

    $('brandText').textContent = t.brand;
    $('lead').textContent = t.lead;
    $('hintline').textContent = t.hint;
    $('creditLead').textContent = t.creditLead;
    $('stage').setAttribute('aria-label', t.stageLabel);
    $('minis').setAttribute('aria-label', t.minisLabel);
    $('langSwitch').setAttribute('aria-label', t.langLabel);

    var btns = document.querySelectorAll('.lang-btn');
    for (var k = 0; k < btns.length; k++) {
      var on = btns[k].dataset.lang === lang;
      btns[k].classList.toggle('on', on);
      btns[k].setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    updateThemeLabel();
    render();
  }

  function go(nextIdx) {
    idx = ((nextIdx % SHAPES.length) + SHAPES.length) % SHAPES.length;
    shapeBtn.classList.remove('pop');
    if (popTimer !== null) {
      clearTimeout(popTimer);
      popTimer = null;
    }
    render();
  }

  function popShape() {
    shapeBtn.classList.remove('pop');
    void shapeBtn.offsetWidth;
    shapeBtn.classList.add('pop');
    if (popTimer !== null) clearTimeout(popTimer);
    popTimer = setTimeout(function () {
      shapeBtn.classList.remove('pop');
      popTimer = null;
    }, 500);
  }

  /* ---------------------------------------------------------- */
  /* 7. EVENT                                                   */
  /* ---------------------------------------------------------- */
  buildMinis();

  $('btnPrev').addEventListener('click', function () { go(idx - 1); });
  $('btnNext').addEventListener('click', function () { go(idx + 1); });
  shapeBtn.addEventListener('click', function () {
    popShape();
    speakText(SHAPES[idx].name[lang], lang, $('btnSay'));
  });
  $('btnSay').addEventListener('click', function () {
    speakText(SHAPES[idx].name[lang], lang, $('btnSay'));
  });
  $('btnSayExample').addEventListener('click', function () {
    speakText(SHAPES[idx].sentence[lang], lang, $('btnSayExample'));
  });

  var langBtns = document.querySelectorAll('.lang-btn');
  for (var i = 0; i < langBtns.length; i++) {
    langBtns[i].addEventListener('click', function () {
      lang = this.dataset.lang === 'en' ? 'en' : 'id';
      try { localStorage.setItem('littlelab.lang', lang); } catch (e) { /* abaikan */ }
      applyLang();
    });
  }

  $('btnTheme').addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('littlelab.theme', next); } catch (e) { /* abaikan */ }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'light' ? '#f7f3ea' : '#05081a');
    updateThemeLabel();
  });

  /* geser di panggung + keyboard panah */
  var startX = null;
  stageEl.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });
  stageEl.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 42) go(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') go(idx + 1);
    else if (e.key === 'ArrowLeft') go(idx - 1);
  });

  applyLang();
})();
