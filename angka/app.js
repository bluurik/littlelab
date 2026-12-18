/* ============================================================
   Angka & Hitung — Little Lab
   Mengenal angka 1–10 dan berlatih menghitung bintang.

   - Ketuk angka di pemilih atau panah untuk pindah angka.
   - Ketuk bintang untuk menyalakannya (menghitung satu per satu),
     atau tekan Hitung semua untuk menghitung berurutan.
   - Speaker memakai voice bawaan perangkat.
   - Mode Dark / Light dan bahasa Indonesia / English,
     tersimpan di localStorage ('littlelab.theme', 'littlelab.lang').

   Tanpa file audio, tanpa library, tanpa akun. Dibuat untuk Besta.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------- */
  /* 1. DATA                                                    */
  /* ---------------------------------------------------------- */
  var NUMBERS = [
    { n: 1, word: { id: 'Satu', en: 'One' } },
    { n: 2, word: { id: 'Dua', en: 'Two' } },
    { n: 3, word: { id: 'Tiga', en: 'Three' } },
    { n: 4, word: { id: 'Empat', en: 'Four' } },
    { n: 5, word: { id: 'Lima', en: 'Five' } },
    { n: 6, word: { id: 'Enam', en: 'Six' } },
    { n: 7, word: { id: 'Tujuh', en: 'Seven' } },
    { n: 8, word: { id: 'Delapan', en: 'Eight' } },
    { n: 9, word: { id: 'Sembilan', en: 'Nine' } },
    { n: 10, word: { id: 'Sepuluh', en: 'Ten' } }
  ];

  var UI = {
    id: {
      brand: 'Angka & Hitung',
      langLabel: 'Bahasa',
      stageLabel: 'Panggung angka',
      starsLabel: 'Bintang untuk dihitung',
      minisLabel: 'Pilih angka 1 sampai 10',
      lead: 'Ketuk angka, lalu hitung bintangnya.',
      prompt: 'Ketuk setiap bintang untuk menghitung, satu per satu.',
      say: function (word) { return 'Dengarkan ' + word; },
      sayLabel: 'Dengar',
      star: function (i) { return 'Bintang ' + i; },
      minisPick: function (n, word) { return 'Pilih angka ' + n + ', ' + word; },
      countStatus: function (c, total) { return c + ' dari ' + total + ' bintang'; },
      allDone: function (total) { return total === 1 ? 'Bintangnya sudah dihitung!' : 'Semua ' + total + ' bintang sudah dihitung!'; },
      countAll: 'Hitung semua',
      stop: 'Berhenti',
      reset: 'Ulangi',
      countAllLabel: 'Hitung semua bintang satu per satu',
      stopLabel: 'Berhenti menghitung',
      resetLabel: 'Ulangi hitungan dari awal',
      prev: 'Angka sebelumnya',
      next: 'Angka berikutnya',
      themeLight: 'Ganti ke mode terang',
      themeDark: 'Ganti ke mode gelap',
      explain: 'Setiap bintang yang menyala berarti satu. Hitung sampai semua bintang menyala, lalu coba angka lain.',
      hint: 'Ketuk bintang, atau tekan Hitung semua',
      creditLead: 'Dibuat untuk',
      title: 'Angka & Hitung · Little Lab',
      metaDesc: 'Angka & Hitung — kenali angka 1–10 dan berlatih menghitung bintang. Ketuk bintang satu per satu, dengar suara angka, dan coba hitung semua. Bahasa Indonesia/English, mode terang/gelap. Tanpa iklan dan tanpa akun. Dibuat untuk Besta.'
    },
    en: {
      brand: 'Numbers & Counting',
      langLabel: 'Language',
      stageLabel: 'Number stage',
      starsLabel: 'Stars to count',
      minisLabel: 'Choose a number from 1 to 10',
      lead: 'Tap a number, then count its stars.',
      prompt: 'Tap each star to count, one by one.',
      say: function (word) { return 'Listen to ' + word; },
      sayLabel: 'Listen',
      star: function (i) { return 'Star ' + i; },
      minisPick: function (n, word) { return 'Choose number ' + n + ', ' + word; },
      countStatus: function (c, total) { return c + ' of ' + total + (total === 1 ? ' star' : ' stars'); },
      allDone: function (total) { return 'All ' + total + (total === 1 ? ' star' : ' stars') + ' counted!'; },
      countAll: 'Count all',
      stop: 'Stop',
      reset: 'Reset',
      countAllLabel: 'Count all the stars one by one',
      stopLabel: 'Stop counting',
      resetLabel: 'Reset the count',
      prev: 'Previous number',
      next: 'Next number',
      themeLight: 'Switch to light mode',
      themeDark: 'Switch to dark mode',
      explain: 'Each glowing star is one. Count until every star is glowing, then try another number.',
      hint: 'Tap a star, or press Count all',
      creditLead: 'Made for',
      title: 'Numbers & Counting · Little Lab',
      metaDesc: 'Numbers & Counting — learn numbers 1–10 and practise counting stars. Tap stars one by one, hear the number, and try counting all. Indonesian/English, light/dark mode. No ads and no account. Made for Besta.'
    }
  };

  /* ---------------------------------------------------------- */
  /* 2. ELEMEN & STATE                                          */
  /* ---------------------------------------------------------- */
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }

  var lang = root.dataset.lang === 'id' ? 'id' : 'en';
  var idx = 0;
  var counted = [];
  var i;
  for (i = 0; i < NUMBERS.length; i++) counted[i] = false;

  var countTimer = null;
  var autoCounting = false;

  var stageEl = $('stage');
  var starsEl = $('stars');
  var minisEl = $('minis');
  var starBtns = [];
  var miniBtns = [];

  var ICO_PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z" /></svg>';
  var ICO_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" /></svg>';

  /* ---------------------------------------------------------- */
  /* 3. SUARA (Web Speech API)                                  */
  /* ---------------------------------------------------------- */
  var canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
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
  /* 4. BANGUN TOMBOL SEKALI (fokus tetap terjaga)              */
  /* ---------------------------------------------------------- */
  function buildStars() {
    var k;
    for (k = 0; k < NUMBERS.length; k++) {
      (function (index) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'star';
        b.dataset.index = String(index);
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<svg class="star-ico" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#star-shape"></use></svg>';
        b.addEventListener('click', onStarClick);
        starsEl.appendChild(b);
        starBtns.push(b);
      })(k);
    }
  }

  function buildMinis() {
    var k;
    for (k = 0; k < NUMBERS.length; k++) {
      (function (index) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'mini';
        b.dataset.index = String(index);
        b.textContent = String(NUMBERS[index].n);
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { go(index); });
        minisEl.appendChild(b);
        miniBtns.push(b);
      })(k);
    }
  }

  /* ---------------------------------------------------------- */
  /* 5. RENDER                                                  */
  /* ---------------------------------------------------------- */
  function currentCount() {
    var c = 0;
    var n = NUMBERS[idx].n;
    for (var k = 0; k < n; k++) if (counted[k]) c++;
    return c;
  }

  function updateStars() {
    var t = UI[lang];
    var n = NUMBERS[idx].n;
    for (var k = 0; k < starBtns.length; k++) {
      var b = starBtns[k];
      var hide = k >= n;
      var on = !hide && counted[k];
      b.hidden = hide;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', t.star(k + 1));
    }
  }

  function updateStatus() {
    var t = UI[lang];
    var n = NUMBERS[idx].n;
    var c = currentCount();
    var all = c === n;
    var statusEl = $('countStatus');
    statusEl.textContent = all ? t.allDone(n) : t.countStatus(c, n);
    statusEl.classList.toggle('done', all);
  }

  function syncCountBtn() {
    var t = UI[lang];
    $('countBtnText').textContent = autoCounting ? t.stop : t.countAll;
    $('countBtnIco').innerHTML = autoCounting ? ICO_PAUSE : ICO_PLAY;
    $('btnCountAll').setAttribute('aria-label', autoCounting ? t.stopLabel : t.countAllLabel);
  }

  function render() {
    var t = UI[lang];
    var item = NUMBERS[idx];
    var n = item.n;
    var other = lang === 'id' ? 'en' : 'id';
    var sayLabel = t.say(item.word[lang]);

    $('numGlyph').textContent = String(n);
    $('numDisplay').classList.toggle('two', n === 10);
    $('numWord').textContent = item.word[lang];
    $('numOther').textContent = '(' + item.word[other] + ')';
    $('numCount').textContent = n + ' / ' + NUMBERS.length;
    $('sayLabel').textContent = t.sayLabel;
    $('btnSay').setAttribute('aria-label', sayLabel);
    $('btnSay').title = sayLabel;
    $('btnPrev').setAttribute('aria-label', t.prev);
    $('btnNext').setAttribute('aria-label', t.next);
    $('resetText').textContent = t.reset;
    $('btnReset').setAttribute('aria-label', t.resetLabel);

    for (var k = 0; k < miniBtns.length; k++) {
      var b = miniBtns[k];
      var on = k === idx;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', t.minisPick(NUMBERS[k].n, NUMBERS[k].word[lang]));
    }

    updateStars();
    updateStatus();
    syncCountBtn();
  }

  /* ---------------------------------------------------------- */
  /* 6. BAHASA, TEMA, NAVIGASI, HITUNG                          */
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
    $('numPrompt').textContent = t.prompt;
    $('explain').textContent = t.explain;
    $('hintline').textContent = t.hint;
    $('creditLead').textContent = t.creditLead;
    $('stage').setAttribute('aria-label', t.stageLabel);
    $('stars').setAttribute('aria-label', t.starsLabel);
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

  function resetCounted() {
    for (var k = 0; k < counted.length; k++) counted[k] = false;
  }

  function stopCount() {
    if (countTimer !== null) {
      clearTimeout(countTimer);
      countTimer = null;
    }
    autoCounting = false;
    syncCountBtn();
  }

  function startCount() {
    stopCount();
    resetCounted();
    updateStars();
    updateStatus();
    autoCounting = true;
    syncCountBtn();

    var next = 0;
    var n = NUMBERS[idx].n;

    function tick() {
      if (!autoCounting) return;
      if (next >= n) {
        autoCounting = false;
        countTimer = null;
        syncCountBtn();
        return;
      }
      counted[next] = true;
      next++;
      updateStars();
      updateStatus();
      if (next >= n) {
        autoCounting = false;
        countTimer = null;
        syncCountBtn();
        return;
      }
      countTimer = setTimeout(tick, 420);
    }
    tick();
  }

  function onStarClick(e) {
    if (autoCounting) stopCount();
    var k = parseInt(e.currentTarget.dataset.index, 10);
    if (isNaN(k) || k >= NUMBERS[idx].n) return;
    counted[k] = !counted[k];
    updateStars();
    updateStatus();
  }

  function go(nextIdx) {
    stopCount();
    idx = ((nextIdx % NUMBERS.length) + NUMBERS.length) % NUMBERS.length;
    resetCounted();
    render();
  }

  /* ---------------------------------------------------------- */
  /* 7. EVENT                                                   */
  /* ---------------------------------------------------------- */
  buildStars();
  buildMinis();

  $('btnPrev').addEventListener('click', function () { go(idx - 1); });
  $('btnNext').addEventListener('click', function () { go(idx + 1); });
  $('btnSay').addEventListener('click', function () {
    speakText(NUMBERS[idx].word[lang], lang, $('btnSay'));
  });
  $('btnCountAll').addEventListener('click', function () {
    if (autoCounting) stopCount();
    else startCount();
  });
  $('btnReset').addEventListener('click', function () {
    stopCount();
    resetCounted();
    updateStars();
    updateStatus();
  });

  var langBtns = document.querySelectorAll('.lang-btn');
  for (i = 0; i < langBtns.length; i++) {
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
