/* Campur Warna · Little Lab
   Ketuk labu kecil: warna pertama masuk labu besar, warna kedua
   bercampur jadi warna baru. Ketuk ketiga mulai lagi dari awal. */
(function () {
  'use strict';

  var COLORS = {
    merah:  { hex: '#e63946', deep: '#c1121f', textLight: '#c1121f', id: 'Merah',  en: 'Red',    pronId: 'meh-rah',  pronEn: 'red' },
    kuning: { hex: '#ffd23f', deep: '#f0b90b', textLight: '#7a5600', id: 'Kuning', en: 'Yellow', pronId: 'koo-ning', pronEn: 'yeh-loh' },
    biru:   { hex: '#3a86ff', deep: '#1d5fd1', textLight: '#1d5fd1', id: 'Biru',   en: 'Blue',   pronId: 'bee-roo',  pronEn: 'bloo' },
    oranye: { hex: '#fb8500', deep: '#fb8500', textLight: '#a84306', id: 'Oranye', en: 'Orange', pronId: 'oh-ran-yeh', pronEn: 'or-inj' },
    hijau:  { hex: '#2fbf71', deep: '#2fbf71', textLight: '#136b4c', id: 'Hijau',  en: 'Green',  pronId: 'hee-jow',  pronEn: 'green' },
    ungu:   { hex: '#8338ec', deep: '#8338ec', textLight: '#6d28d9', id: 'Ungu',   en: 'Purple', pronId: 'oong-oo',  pronEn: 'per-pul' },
  };
  var PRIMARY = ['merah', 'kuning', 'biru'];
  var MIX = {
    'kuning+merah': 'oranye',
    'biru+kuning': 'hijau',
    'biru+merah': 'ungu',
  };

  var UI = {
    id: {
      title: 'Campur Warna',
      subtitle: 'Ketuk dua warna, lihat campurannya!',
      back: 'Kembali',
      themeLabel: 'Ganti tema',
      pickLabel: 'Pilih warna',
      tapColor: 'Ketuk warna!',
      tapColorSub: 'Tap a color!',
      speak: 'Dengar',
      reset: 'Ulangi',
      parentsTitle: 'Untuk orang tua',
      parentsText: 'Merah, kuning, dan biru adalah warna primer — warna dasar yang tidak bisa dibuat dari campuran warna lain. Dua warna primer yang dicampur menghasilkan warna sekunder: merah + kuning = oranye, kuning + biru = hijau, merah + biru = ungu. Biarkan anak menebak dulu sebelum mengetuk warna kedua.',
      make: function (a, b, r) { return a + ' dan ' + b.toLowerCase() + ' jadi ' + r.toLowerCase() + '!'; },
      same: function (a) { return a + ' dan ' + a.toLowerCase() + ' tetap ' + a.toLowerCase() + '!'; },
      one: function (a) { return a + '!'; },
    },
    en: {
      title: 'Color Mixing',
      subtitle: 'Tap two colors, see what they make!',
      back: 'Back',
      themeLabel: 'Switch theme',
      pickLabel: 'Pick a color',
      tapColor: 'Tap a color!',
      tapColorSub: 'Ketuk warna!',
      speak: 'Listen',
      reset: 'Reset',
      parentsTitle: 'For grown-ups',
      parentsText: 'Red, yellow, and blue are primary colors — the basic colors that cannot be made by mixing others. Mixing two primaries makes a secondary color: red + yellow = orange, yellow + blue = green, red + blue = purple. Let your child guess before tapping the second color.',
      make: function (a, b, r) { return a + ' and ' + b.toLowerCase() + ' make ' + r.toLowerCase() + '!'; },
      same: function (a) { return a + ' and ' + a.toLowerCase() + ' stay ' + a.toLowerCase() + '!'; },
      one: function (a) { return a + '!'; },
    },
  };

  var lang = 'en';
  var theme = 'light';
  try {
    if (localStorage.getItem('littlelab.lang') === 'id') lang = 'id';
    if (localStorage.getItem('littlelab.theme') === 'dark') theme = 'dark';
  } catch (e) { /* localStorage tidak tersedia */ }

  var picks = [];        // warna yang sudah diketuk (0, 1, atau 2)
  var resultKey = null;  // warna hasil di labu besar
  var lastSentence = ''; // kalimat terakhir untuk tombol Dengar

  var $ = function (id) { return document.getElementById(id); };
  var liquid = $('liquid');
  var bubbles = $('bubbles');
  var bigFlask = $('bigFlask');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function T() { return UI[lang]; }
  function nameOf(key) { return COLORS[key][lang]; }
  function pronOf(key) { return lang === 'id' ? COLORS[key].pronId : COLORS[key].pronEn; }
  function otherNameOf(key) { return lang === 'id' ? COLORS[key].en : COLORS[key].id; }

  /* ---------- suara ---------- */
  function speak(text) {
    if (!text) return;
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

  /* ---------- efek ---------- */
  function burstBubbles() {
    if (reducedMotion) return;
    bubbles.innerHTML = '';
    for (var i = 0; i < 9; i++) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', 66 + Math.random() * 68);
      c.setAttribute('cy', 138 + Math.random() * 26);
      c.setAttribute('r', 3 + Math.random() * 5);
      c.setAttribute('class', 'rise');
      c.style.animationDelay = (Math.random() * 0.45) + 's';
      bubbles.appendChild(c);
    }
  }
  function wiggle() {
    if (reducedMotion) return;
    bigFlask.classList.remove('wiggle');
    void bigFlask.offsetWidth;
    bigFlask.classList.add('wiggle');
  }

  /* ---------- render ---------- */
  function render() {
    var t = T();
    document.documentElement.lang = lang;
    document.title = t.title + ' · Little Lab';
    $('title').textContent = t.title;
    $('subtitle').textContent = t.subtitle;
    $('btnTheme').setAttribute('aria-label', t.themeLabel);
    var lbs = document.querySelectorAll('#langSwitch .lang-btn');
    for (var i = 0; i < lbs.length; i++) {
      var on = lbs[i].getAttribute('data-lang') === lang;
      lbs[i].classList.toggle('on', on);
      lbs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    $('speakLabel').textContent = t.speak;
    $('resetLabel').textContent = t.reset;
    $('parentsTitle').textContent = t.parentsTitle;
    $('parentsText').textContent = t.parentsText;
    $('pickers').setAttribute('aria-label', t.pickLabel);

    // nama labu kecil mengikuti bahasa
    PRIMARY.forEach(function (key) {
      var el = $('picker-name-' + key);
      if (el) el.textContent = nameOf(key);
      var btn = $('picker-' + key);
      if (btn) {
        btn.setAttribute('aria-label', nameOf(key));
        btn.classList.toggle('picked', picks.indexOf(key) !== -1);
      }
    });

    if (!resultKey) {
      liquid.setAttribute('fill', getComputedStyle(document.documentElement).getPropertyValue('--empty-liquid').trim() || '#c9cede');
      $('colorName').textContent = t.tapColor;
      $('colorSub').textContent = t.tapColorSub;
      $('formula').innerHTML = '';
      return;
    }

    var deep = picks.length === 2 && picks[0] === picks[1];
    liquid.setAttribute('fill', deep ? COLORS[resultKey].deep : COLORS[resultKey].hex);
    $('colorName').textContent = nameOf(resultKey);
    $('colorName').style.color = theme === 'light' ? COLORS[resultKey].textLight : COLORS[resultKey].hex;
    $('colorSub').textContent = otherNameOf(resultKey) + ' · ' + pronOf(resultKey);

    if (picks.length === 2) {
      $('formula').innerHTML =
        dot(picks[0]) + nameOf(picks[0]) + ' + ' + dot(picks[1]) + nameOf(picks[1]) +
        ' = ' + dot(resultKey) + nameOf(resultKey);
    } else {
      $('formula').innerHTML = dot(picks[0]) + nameOf(picks[0]) + ' + …';
    }
  }
  function dot(key) {
    return '<span class="dot" style="background:' + COLORS[key].hex + '"></span>';
  }

  /* ---------- mekanik ---------- */
  function tapColor(key) {
    if (picks.length >= 2) picks = []; // ketuk ketiga: mulai lagi
    picks.push(key);

    if (picks.length === 1) {
      resultKey = key;
      lastSentence = T().one(nameOf(key));
    } else if (picks[0] === picks[1]) {
      resultKey = key; // warna sama: tetap, tampil lebih pekat
      lastSentence = T().same(nameOf(key));
    } else {
      var pair = picks.slice().sort().join('+');
      resultKey = MIX[pair];
      lastSentence = T().make(nameOf(picks[0]), nameOf(picks[1]), nameOf(resultKey));
    }
    render();
    burstBubbles();
    wiggle();
    speak(lastSentence);
  }

  function reset() {
    picks = [];
    resultKey = null;
    lastSentence = '';
    $('colorName').style.color = '';
    render();
    wiggle();
  }

  /* ---------- labu kecil ---------- */
  function miniFlask(hex) {
    return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
      '<defs><clipPath id="clip-' + hex.slice(1) + '">' +
      '<path d="M84 26h32v34l34 86a16 16 0 0 1-15 22H65a16 16 0 0 1-15-22l34-86Z"/></clipPath></defs>' +
      '<path d="M84 26h32v34l34 86a16 16 0 0 1-15 22H65a16 16 0 0 1-15-22l34-86Z" fill="rgba(255,255,255,.07)" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>' +
      '<g clip-path="url(#clip-' + hex.slice(1) + ')"><path d="M40 112q20-12 40 0t40 0 40 0v68H40Z" fill="' + hex + '"/></g>' +
      '<rect x="78" y="16" width="44" height="14" rx="7" fill="currentColor" opacity=".65"/>' +
      '<circle cx="88" cy="88" r="6" fill="currentColor"/><circle cx="112" cy="88" r="6" fill="currentColor"/>' +
      '<path d="M88 100q12 10 24 0" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>' +
      '</svg>';
  }
  var pickers = $('pickers');
  PRIMARY.forEach(function (key) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'picker';
    btn.id = 'picker-' + key;
    btn.innerHTML = miniFlask(COLORS[key].hex) +
      '<span class="picker-name" id="picker-name-' + key + '"></span>';
    btn.addEventListener('click', function () { tapColor(key); });
    pickers.appendChild(btn);
  });

  /* ---------- tombol ---------- */
  $('btnReset').addEventListener('click', reset);
  $('btnSpeak').addEventListener('click', function () {
    speak(lastSentence || T().tapColor);
  });
  document.getElementById('langSwitch').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (!b) return;
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
    // kalimat terakhir diucapkan ulang dalam bahasa baru bila ada hasil
    if (resultKey && picks.length === 2) {
      lastSentence = picks[0] === picks[1]
        ? T().same(nameOf(resultKey))
        : T().make(nameOf(picks[0]), nameOf(picks[1]), nameOf(resultKey));
    } else if (resultKey) {
      lastSentence = T().one(nameOf(resultKey));
    }
    render();
  });
  $('btnTheme').addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#0b1026');
    render(); // cairan kosong mengikuti tema
  });

  document.documentElement.dataset.theme = theme;
  render();
})();
