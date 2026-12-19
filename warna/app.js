/* Campur Warna · Little Lab
   Campur sampai 3 warna (merah/kuning/biru/putih/hitam), mode
   Tebak Campuran, dan pelangi koleksi. Tanpa skor. */
(function () {
  'use strict';

  var COLORS = {
    merah:  { hex: '#e63946', deep: '#c1121f', textLight: '#c1121f', id: 'Merah',  en: 'Red',    pronId: 'meh-rah',  pronEn: 'red', family: 'merah' },
    kuning: { hex: '#ffd23f', deep: '#f0b90b', textLight: '#7a5600', id: 'Kuning', en: 'Yellow', pronId: 'koo-ning', pronEn: 'yeh-loh', family: 'kuning' },
    biru:   { hex: '#3a86ff', deep: '#1d5fd1', textLight: '#1d5fd1', id: 'Biru',   en: 'Blue',   pronId: 'bee-roo',  pronEn: 'bloo', family: 'biru' },
    putih:  { hex: '#ffffff', deep: '#e8ecf4', textLight: '#5b6b8c', id: 'Putih',  en: 'White',  pronId: 'poo-tee',  pronEn: 'wait' },
    hitam:  { hex: '#23232b', deep: '#101014', textLight: '#23232b', id: 'Hitam',  en: 'Black',  pronId: 'hee-tahm', pronEn: 'blek' },
    oranye: { hex: '#fb8500', deep: '#e06f00', textLight: '#a84306', id: 'Oranye', en: 'Orange', pronId: 'oh-ran-yeh', pronEn: 'or-inj', family: 'oranye' },
    hijau:  { hex: '#2fbf71', deep: '#1f9d5c', textLight: '#136b4c', id: 'Hijau',  en: 'Green',  pronId: 'hee-jow',  pronEn: 'green', family: 'hijau' },
    ungu:   { hex: '#8338ec', deep: '#6d28d9', textLight: '#6d28d9', id: 'Ungu',   en: 'Purple', pronId: 'oong-oo',  pronEn: 'per-pul', family: 'ungu' },
    pink:   { hex: '#ff8fab', deep: '#fb6f92', textLight: '#c2255c', id: 'Pink',   en: 'Pink',   pronId: 'pingk',    pronEn: 'pingk', family: 'merah' },
    birumuda: { hex: '#8ecae6', deep: '#5fb3dd', textLight: '#1d6f9f', id: 'Biru Muda', en: 'Light Blue', pronId: 'bee-roo moo-dah', pronEn: 'lait bloo', family: 'biru' },
    kuningmuda: { hex: '#fff3b0', deep: '#ffe66d', textLight: '#7a5600', id: 'Kuning Muda', en: 'Light Yellow', pronId: 'koo-ning moo-dah', pronEn: 'lait yeh-loh', family: 'kuning' },
    merahtua: { hex: '#8d0801', deep: '#660600', textLight: '#8d0801', id: 'Merah Tua', en: 'Dark Red', pronId: 'meh-rah too-ah', pronEn: 'dark red', family: 'merah' },
    birutua: { hex: '#023e8a', deep: '#012a5e', textLight: '#023e8a', id: 'Biru Tua', en: 'Dark Blue', pronId: 'bee-roo too-ah', pronEn: 'dark bloo', family: 'biru' },
    zaitun: { hex: '#808000', deep: '#606000', textLight: '#5c5c00', id: 'Hijau Zaitun', en: 'Olive', pronId: 'hee-jow zai-toon', pronEn: 'o-liv', family: 'hijau' },
    abu:    { hex: '#9aa3b2', deep: '#6c757d', textLight: '#495057', id: 'Abu-abu', en: 'Grey',  pronId: 'ah-boo ah-boo', pronEn: 'grey' },
    cokelat: { hex: '#8b5e34', deep: '#6f4518', textLight: '#6f4518', id: 'Cokelat', en: 'Brown', pronId: 'cho-keh-laht', pronEn: 'braun' },
    oranyemuda: { hex: '#ffb703', deep: '#fb8500', textLight: '#9a5b00', id: 'Oranye Muda', en: 'Light Orange', pronId: 'oh-ran-yeh moo-dah', pronEn: 'lait or-inj', family: 'oranye' },
    hijaumuda: { hex: '#95d5b2', deep: '#52b788', textLight: '#1b6b4a', id: 'Hijau Muda', en: 'Light Green', pronId: 'hee-jow moo-dah', pronEn: 'lait green', family: 'hijau' },
    ungumuda: { hex: '#c77dff', deep: '#9d4edd', textLight: '#7b2cbf', id: 'Ungu Muda', en: 'Light Purple', pronId: 'oong-oo moo-dah', pronEn: 'lait per-pul', family: 'ungu' },
    baru:   { hex: '#b08968', deep: '#8b5e34', textLight: '#6f4518', id: 'Warna Baru!', en: 'New Color!', pronId: 'war-nah bah-roo', pronEn: 'nyoo kuh-ler' }
  };
  var PICKABLE = ['merah', 'kuning', 'biru', 'putih', 'hitam'];
  var RAINBOW = ['merah', 'oranye', 'kuning', 'hijau', 'biru', 'ungu'];
  var TARGETS = [
    { result: 'oranye', pair: ['merah', 'kuning'] },
    { result: 'hijau', pair: ['kuning', 'biru'] },
    { result: 'ungu', pair: ['merah', 'biru'] },
    { result: 'pink', pair: ['merah', 'putih'] },
    { result: 'abu', pair: ['putih', 'hitam'] },
    { result: 'cokelat', pair: ['merah', 'kuning', 'biru'] }
  ];

  function mixKey(picks) {
    var s = picks.slice().sort().join('+');
    var named = {
      'kuning+merah': 'oranye', 'biru+kuning': 'hijau', 'biru+merah': 'ungu',
      'merah+putih': 'pink', 'biru+putih': 'birumuda', 'kuning+putih': 'kuningmuda',
      'hitam+merah': 'merahtua', 'biru+hitam': 'birutua', 'hitam+kuning': 'zaitun',
      'hitam+putih': 'abu',
      'biru+kuning+merah': 'cokelat',
      'kuning+merah+putih': 'oranyemuda', 'biru+kuning+putih': 'hijaumuda',
      'biru+merah+putih': 'ungumuda',
      'hitam+kuning+merah': 'cokelat', 'biru+hitam+kuning': 'cokelat',
      'biru+hitam+merah': 'cokelat',
      'hitam+merah+putih': 'pink', 'biru+hitam+putih': 'abu',
      'hitam+kuning+putih': 'zaitun'
    };
    if (named[s]) return named[s];
    if (picks.length === 1) return picks[0];
    return 'baru';
  }
  function blendHex(picks) {
    var r = 1, g = 1, b = 1;
    picks.forEach(function (k) {
      var h = COLORS[k].hex;
      r *= parseInt(h.slice(1, 3), 16) / 255;
      g *= parseInt(h.slice(3, 5), 16) / 255;
      b *= parseInt(h.slice(5, 7), 16) / 255;
    });
    var n = 1 / picks.length;
    function ch(v) { var x = Math.round(255 * Math.pow(Math.max(v, 0.001), n)); return ('0' + x.toString(16)).slice(-2); }
    return '#' + ch(r) + ch(g) + ch(b);
  }

  var UI = {
    id: {
      title: 'Campur Warna', subtitle: 'Ketuk sampai tiga warna, lihat campurannya!',
      themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap', pickLabel: 'Pilih warna',
      tapColor: 'Ketuk warna!', tapColorSub: 'Tap a color!',
      speak: 'Dengar', reset: 'Ulangi', free: 'Bebas', guess: 'Tebak', next: 'Berikutnya',
      parentsTitle: 'Untuk orang tua',
      parentsText: 'Merah, kuning, dan biru adalah warna primer. Dua warna primer jadi warna sekunder: merah + kuning = oranye, kuning + biru = hijau, merah + biru = ungu. Putih membuat warna lebih muda, hitam membuat warna lebih tua, dan tiga warna primer sekaligus jadi cokelat. Biarkan anak menebak dulu sebelum mengetuk.',
      rainbow: 'Pelangi koleksimu', rainbowDone: 'Pelanginya lengkap!',
      make: function (names, r) { return names.join(' dan ') + ' jadi ' + r.toLowerCase() + '!'; },
      same: function (a) { return a + ' dan ' + a.toLowerCase() + ' tetap ' + a.toLowerCase() + ', lebih pekat!'; },
      one: function (a) { return a + '!'; },
      guessPrompt: function (r) { return 'Ayo bikin ' + r.toLowerCase() + '!'; },
      correct: function (names, r) { return 'Betul! ' + names.join(' dan ') + ' jadi ' + r.toLowerCase() + '!'; },
      wrong: function (r) { return 'Ternyata jadi ' + r.toLowerCase() + '! Coba lagi yuk.'; }
    },
    en: {
      title: 'Color Mixing', subtitle: 'Tap up to three colors, see what they make!',
      themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode', pickLabel: 'Pick a color',
      tapColor: 'Tap a color!', tapColorSub: 'Ketuk warna!',
      speak: 'Listen', reset: 'Reset', free: 'Free', guess: 'Guess', next: 'Next',
      parentsTitle: 'For grown-ups',
      parentsText: 'Red, yellow, and blue are primary colors. Two primaries make a secondary color: red + yellow = orange, yellow + blue = green, red + blue = purple. White makes colors lighter, black makes them darker, and all three primaries together make brown. Let your child guess before tapping.',
      rainbow: 'Your rainbow collection', rainbowDone: 'The rainbow is complete!',
      make: function (names, r) { return names.join(' and ') + ' make ' + r.toLowerCase() + '!'; },
      same: function (a) { return a + ' and ' + a.toLowerCase() + ' stay ' + a.toLowerCase() + ', deeper!'; },
      one: function (a) { return a + '!'; },
      guessPrompt: function (r) { return "Let's make " + r.toLowerCase() + '!'; },
      correct: function (names, r) { return 'That\'s right! ' + names.join(' and ') + ' make ' + r.toLowerCase() + '!'; },
      wrong: function (r) { return 'It turned ' + r.toLowerCase() + '! Try again.'; }
    }
  };

  var lang = 'en', theme = 'light';
  try {
    if (localStorage.getItem('littlelab.lang') === 'id') lang = 'id';
    if (localStorage.getItem('littlelab.theme') === 'dark') theme = 'dark';
  } catch (e) {}

  var picks = [], resultKey = null, resultHex = null, lastSentence = '';
  var mode = 'free', targetIdx = 0, attemptDone = false;
  var rainbowFilled = {};
  try { rainbowFilled = JSON.parse(localStorage.getItem('littlelab.warna.rainbow') || '{}') || {}; } catch (e) { rainbowFilled = {}; }

  var $ = function (id) { return document.getElementById(id); };
  var liquid = $('liquid'), bubbles = $('bubbles'), bigFlask = $('bigFlask');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function T() { return UI[lang]; }
  function nameOf(k) { return COLORS[k][lang]; }
  function pronOf(k) { return lang === 'id' ? COLORS[k].pronId : COLORS[k].pronEn; }
  function otherNameOf(k) { return lang === 'id' ? COLORS[k].en : COLORS[k].id; }
  function pickNames() { return picks.map(function (k, i) { return i === 0 ? nameOf(k) : nameOf(k).toLowerCase(); }); }

  function speak(text) {
    if (!text) return;
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = 0.85; u.pitch = 1.1;
      var voices = window.speechSynthesis.getVoices();
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(u.lang.slice(0, 2)) === 0) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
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
    bigFlask.classList.remove('wiggle'); void bigFlask.offsetWidth; bigFlask.classList.add('wiggle');
  }

  /* ---------- pelangi ---------- */
  function arcPath(cx, cy, r, a0, a1) {
    var x0 = cx + r * Math.cos(a0), y0 = cy - r * Math.sin(a0);
    var x1 = cx + r * Math.cos(a1), y1 = cy - r * Math.sin(a1);
    return 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1);
  }
  function renderRainbow(justFilled) {
    var svg = $('rainbow'), html = '';
    RAINBOW.forEach(function (fam, i) {
      var a0 = Math.PI - i * Math.PI / 6, a1 = Math.PI - (i + 1) * Math.PI / 6;
      var filled = !!rainbowFilled[fam];
      html += '<path class="rb-seg' + (filled ? ' filled' : '') + (justFilled === fam ? ' sparkle' : '') +
        '" d="' + arcPath(110, 108, 88, a0, a1) + '" stroke="' + (filled ? COLORS[fam].hex : 'currentColor') + '"/>';
    });
    svg.innerHTML = html;
    var done = RAINBOW.every(function (f) { return rainbowFilled[f]; });
    $('rainbowLabel').textContent = done ? T().rainbowDone : T().rainbow;
    return done;
  }
  function collectRainbow() {
    if (!resultKey) return false;
    var fam = COLORS[resultKey].family;
    if (!fam || rainbowFilled[fam]) return false;
    rainbowFilled[fam] = true;
    try { localStorage.setItem('littlelab.warna.rainbow', JSON.stringify(rainbowFilled)); } catch (e) {}
    var done = renderRainbow(fam);
    if (done) lastSentence += ' ' + T().rainbowDone;
    return true;
  }

  function dot(key) { return '<span class="dot" style="background:' + COLORS[key].hex + '"></span>'; }

  function render() {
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
    $('resetLabel').textContent = t.reset;
    $('parentsTitle').textContent = t.parentsTitle;
    $('parentsText').textContent = t.parentsText;
    $('pickers').setAttribute('aria-label', t.pickLabel);
    $('modeFree').textContent = t.free;
    $('modeGuess').textContent = t.guess;
    $('modeFree').classList.toggle('on', mode === 'free');
    $('modeGuess').classList.toggle('on', mode === 'guess');
    $('modeFree').setAttribute('aria-pressed', mode === 'free' ? 'true' : 'false');
    $('modeGuess').setAttribute('aria-pressed', mode === 'guess' ? 'true' : 'false');
    $('guessPrompt').hidden = mode !== 'guess';
    $('nextLabel').textContent = t.next;
    if (mode === 'guess') {
      var target = TARGETS[targetIdx];
      $('guessText').textContent = t.guessPrompt(nameOf(target.result));
      $('targetBlob').style.background = COLORS[target.result].hex;
    }
    renderRainbow(null);

    PICKABLE.forEach(function (key) {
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
      $('colorName').style.color = '';
      $('colorSub').textContent = t.tapColorSub;
      $('formula').innerHTML = '';
      return;
    }
    var deep = picks.length >= 2 && picks.every(function (k) { return k === picks[0]; });
    liquid.setAttribute('fill', resultHex || (deep ? COLORS[resultKey].deep : COLORS[resultKey].hex));
    $('colorName').textContent = nameOf(resultKey);
    $('colorName').style.color = theme === 'light' ? COLORS[resultKey].textLight : (resultHex || COLORS[resultKey].hex);
    $('colorSub').textContent = otherNameOf(resultKey) + ' · ' + pronOf(resultKey);
    var parts = picks.map(function (k) { return dot(k) + nameOf(k); }).join(' + ');
    $('formula').innerHTML = picks.length >= 2
      ? parts + ' = ' + dot(resultKey) + nameOf(resultKey)
      : parts + ' + …';
  }

  function clearHint() {
    PICKABLE.forEach(function (k) { var b = $('picker-' + k); if (b) b.classList.remove('hint'); });
  }

  function tapColor(key) {
    clearHint();
    if (mode === 'guess') {
      var target = TARGETS[targetIdx];
      if (attemptDone || picks.length >= target.pair.length) { picks = []; attemptDone = false; }
      picks.push(key);
      resultKey = mixKey(picks);
      resultHex = resultKey === 'baru' ? blendHex(picks) : null;
      if (picks.length === 1 && target.pair.length > 1) {
        lastSentence = T().one(nameOf(key));
      } else if (picks.length >= target.pair.length) {
        attemptDone = true;
        var sorted = picks.slice().sort().join('+');
        var want = target.pair.slice().sort().join('+');
        if (sorted === want || resultKey === target.result) {
          resultKey = target.result; resultHex = null;
          lastSentence = T().correct(pickNames(), nameOf(target.result));
        } else {
          lastSentence = T().wrong(nameOf(resultKey));
          render(); burstBubbles(); wiggle(); speak(lastSentence);
          target.pair.forEach(function (k) { var b = $('picker-' + k); if (b) b.classList.add('hint'); });
          collectRainbow(); render();
          target.pair.forEach(function (k) { var b = $('picker-' + k); if (b) b.classList.add('hint'); });
          return;
        }
      }
    } else {
      if (picks.length >= 3) picks = [];
      picks.push(key);
      resultKey = mixKey(picks);
      resultHex = resultKey === 'baru' ? blendHex(picks) : null;
      if (picks.length === 1) lastSentence = T().one(nameOf(key));
      else if (picks.every(function (k) { return k === picks[0]; })) {
        resultKey = picks[0]; resultHex = null;
        lastSentence = T().same(nameOf(picks[0]));
      } else lastSentence = T().make(pickNames(), nameOf(resultKey));
    }
    collectRainbow();
    render(); burstBubbles(); wiggle(); speak(lastSentence);
  }

  function reset() {
    picks = []; resultKey = null; resultHex = null; lastSentence = ''; attemptDone = false;
    clearHint(); render(); wiggle();
  }
  function setMode(m) {
    mode = m; reset();
    if (mode === 'guess') speak(T().guessPrompt(nameOf(TARGETS[targetIdx].result)));
  }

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
  PICKABLE.forEach(function (key) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'picker'; btn.id = 'picker-' + key;
    btn.innerHTML = miniFlask(COLORS[key].hex) + '<span class="picker-name" id="picker-name-' + key + '"></span>';
    btn.addEventListener('click', function () { tapColor(key); });
    pickers.appendChild(btn);
  });

  $('btnReset').addEventListener('click', reset);
  $('btnSpeak').addEventListener('click', function () { speak(lastSentence || T().tapColor); });
  $('modeFree').addEventListener('click', function () { setMode('free'); });
  $('modeGuess').addEventListener('click', function () { setMode('guess'); });
  $('btnNextTarget').addEventListener('click', function () {
    targetIdx = (targetIdx + 1) % TARGETS.length;
    reset();
    speak(T().guessPrompt(nameOf(TARGETS[targetIdx].result)));
  });
  document.getElementById('langSwitch').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (!b) return;
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
    if (resultKey && picks.length >= 2) lastSentence = T().make(pickNames(), nameOf(resultKey));
    else if (resultKey) lastSentence = T().one(nameOf(resultKey));
    render();
  });
  $('btnTheme').addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    $('btnTheme').setAttribute('aria-label', theme === 'dark' ? T().themeToLight : T().themeToDark);
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#0b1026');
    render();
  });

  document.documentElement.dataset.theme = theme;
  render();
})();
