/* ============================================================
   Angka & Hitung · Little Lab
   Mengenal angka 1–10, berlatih menghitung bintang, dan bermain
   tebak angka/jumlah.

   - Mode Kenali: ketuk angka/bintang, hitung satu per satu atau
     pakai Hitung semua.
   - Mode Tebak: kenali lambang angka dari kata, atau hitung bintang
     lalu pilih angka yang cocok. Tanpa skor, tanpa hukuman.
   - Suara memakai Web Speech API + Web Audio lembut (bisa dimatikan).
   - Mode Dark / Light, bahasa Indonesia / English, dan suara
     tersimpan di localStorage ('littlelab.theme', 'littlelab.lang',
     'littlelab.sound').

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
      appTitle: 'Angka & Hitung · Numbers & Counting',
      tabsLabel: 'Kegiatan angka',
      tabLearn: 'Kenali',
      tabQuiz: 'Tebak',
      langLabel: 'Bahasa',
      starsLabel: 'Bintang untuk dihitung',
      minisLabel: 'Pilih angka 1 sampai 10',
      leadLearn: 'Ketuk angka untuk mendengar namanya, lalu hitung bintangnya.',
      leadQuiz: 'Tebak angka yang muncul, lalu pilih jawabannya.',
      prompt: 'Ketuk setiap bintang untuk menghitung, satu per satu.',
      numTap: function (word) { return 'Dengarkan angka ' + word; },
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
      soundOn: 'Matikan suara',
      soundOff: 'Nyalakan suara',
      explain: 'Setiap bintang yang menyala berarti satu. Ketuk angka untuk mendengar namanya, lalu hitung semua bintang dan coba angka lain.',
      hint: 'Ketuk bintang, atau tekan Hitung semua',
      quizKickerFind: 'Tebak angka',
      quizKickerCount: 'Tebak jumlah',
      promptFind: function (word) { return 'Mana angka ' + word + '?'; },
      promptCount: 'Ada berapa bintang?',
      quizSpeak: 'Dengarkan pertanyaan',
      quizStarsLabel: function (n) { return n + ' bintang untuk dihitung'; },
      choicesLabel: 'Pilih jawaban',
      answerLabel: function (n) { return 'Pilih angka ' + n; },
      quizInitial: 'Pilih jawaban yang benar.',
      quizCorrect: function (n, word) { return 'Hebat! Ini angka ' + n + ' (' + word + ').'; },
      quizWrongFind: 'Belum tepat. Cocokkan lagi kata dan angkanya, ya.',
      quizWrongCount: 'Belum tepat. Hitung bintangnya sekali lagi, ya.',
      quizHintFind: 'Ketuk angka yang cocok dengan kata di atas.',
      quizHintCount: 'Ketuk bintang untuk menghitung, lalu pilih angkanya.',
      nextQuestion: 'Soal berikutnya',
      newQuestion: 'Soal lain',
      nextQuestionLabel: 'Ke soal berikutnya',
      newQuestionLabel: 'Ganti dengan soal lain',
      creditLead: 'Dibuat untuk',
      title: 'Angka & Hitung · Little Lab',
      metaDesc: 'Angka & Hitung · kenali angka 1–10, hitung bintang, dan main tebak angka. Ketuk bintang untuk menghitung, dengar suara angka, dan coba tebak jumlah atau lambang angkanya. Suara ID/EN, mode terang/gelap. Tanpa iklan, tanpa akun, tanpa skor. Dibuat untuk Besta.'
    },
    en: {
      brand: 'Numbers & Counting',
      appTitle: 'Numbers & Counting · Angka & Hitung',
      tabsLabel: 'Number activities',
      tabLearn: 'Explore',
      tabQuiz: 'Guess',
      langLabel: 'Language',
      starsLabel: 'Stars to count',
      minisLabel: 'Choose a number from 1 to 10',
      leadLearn: 'Tap a number to hear its name, then count its stars.',
      leadQuiz: 'Guess the number that appears, then pick the answer.',
      prompt: 'Tap each star to count, one by one.',
      numTap: function (word) { return 'Listen to number ' + word; },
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
      soundOn: 'Mute sound',
      soundOff: 'Turn sound on',
      explain: 'Each glowing star is one. Tap the number to hear its name, then count every star and try another number.',
      hint: 'Tap a star, or press Count all',
      quizKickerFind: 'Guess the number',
      quizKickerCount: 'Guess the amount',
      promptFind: function (word) { return 'Which number is ' + word + '?'; },
      promptCount: 'How many stars?',
      quizSpeak: 'Listen to the question',
      quizStarsLabel: function (n) { return n + (n === 1 ? ' star' : ' stars') + ' to count'; },
      choicesLabel: 'Pick an answer',
      answerLabel: function (n) { return 'Choose number ' + n; },
      quizInitial: 'Pick the correct answer.',
      quizCorrect: function (n, word) { return 'Awesome! This is number ' + n + ' (' + word + ').'; },
      quizWrongFind: 'Not quite yet. Match the word and the number again.',
      quizWrongCount: 'Not quite yet. Count the stars once more.',
      quizHintFind: 'Tap the number that matches the word above.',
      quizHintCount: 'Tap the stars to count, then pick the number.',
      nextQuestion: 'Next question',
      newQuestion: 'Another question',
      nextQuestionLabel: 'Go to the next question',
      newQuestionLabel: 'Try another question',
      creditLead: 'Made for',
      title: 'Numbers & Counting · Little Lab',
      metaDesc: 'Numbers & Counting · learn numbers 1–10, count glowing stars, and play a guessing game. Explore numbers, hear them spoken, count at your own pace, and guess the amount or numeral. ID/EN sound, light/dark mode, no score, no ads, no account. Made for Besta.'
    }
  };

  /* ---------------------------------------------------------- */
  /* 2. ELEMEN & STATE                                          */
  /* ---------------------------------------------------------- */
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }

  var store = {
    get: function (key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, value); } catch (e) { /* abaikan */ }
    }
  };

  var lang = root.dataset.lang === 'id' ? 'id' : 'en';
  var soundOn = store.get('littlelab.sound') !== 'off';
  root.dataset.sound = soundOn ? 'on' : 'off';

  var mode = 'learn';
  var idx = 0;
  var counted = [];
  var i;
  for (i = 0; i < NUMBERS.length; i++) counted[i] = false;

  var countTimer = null;
  var autoCounting = false;
  var celebrated = false;
  var quiz = null;

  var stageEl = $('stage');
  var starsEl = $('stars');
  var minisEl = $('minis');
  var modeTabsEl = $('modeTabs');
  var learnViewEl = $('learnView');
  var quizViewEl = $('quizView');
  var learnPanelEl = $('learnPanel');
  var quizAnswersEl = $('quizAnswers');
  var quizShowcaseEl = $('quizShowcase');
  var tabLearnEl = $('tab-learn');
  var tabQuizEl = $('tab-quiz');
  var starBtns = [];
  var miniBtns = [];

  var ICO_PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z" /></svg>';
  var ICO_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" /></svg>';

  /* ---------------------------------------------------------- */
  /* 3. SUARA (Web Speech API + Web Audio)                      */
  /* ---------------------------------------------------------- */
  var canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var BCP47 = { id: 'id-ID', en: 'en-US' };
  var activeSayBtn = null;
  var audioCtx = null;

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

  function speakText(text, code, btn, rate) {
    if (!canSpeak || !soundOn || !text) return false;
    stopSpeech();
    try {
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = BCP47[code] || code;
      utter.rate = rate || 0.84;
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

  function speakNumber(number, rate) {
    if (!soundOn || !number || number < 1 || number > NUMBERS.length) return;
    speakText(NUMBERS[number - 1].word[lang], lang, null, rate || 0.96);
  }

  function getAudioCtx() {
    if (!soundOn) return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, type, volume) {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + (startOffset || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) { /* suara opsional */ }
  }

  function playSoftTap() {
    playTone(320, 0, 0.08, 'sine', 0.07);
  }

  function playPop(count, rising) {
    if (!soundOn) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      var base = rising ? 340 + count * 36 : 380;
      var end = rising ? 640 + count * 42 : 250;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(end, now + 0.1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(rising ? 0.12 : 0.06, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } catch (e) { /* suara opsional */ }
  }

  function playGentleBoop() {
    if (!soundOn) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(245, now);
      osc.frequency.linearRampToValueAtTime(190, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.1, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch (e) { /* suara opsional */ }
  }

  function playCorrectChime() {
    if (!soundOn) return;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, k) {
      playTone(freq, k * 0.07, 0.32, 'triangle', 0.11);
    });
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
  /* 5. RENDER MODE KENALI                                      */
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
    if (all) {
      statusEl.textContent = t.allDone(n);
      if (!celebrated) {
        celebrated = true;
        celebrate();
        playCorrectChime();
      }
    } else {
      statusEl.textContent = t.countStatus(c, n);
      celebrated = false;
    }
    statusEl.classList.toggle('done', all);
  }

  function syncCountBtn() {
    var t = UI[lang];
    $('countBtnText').textContent = autoCounting ? t.stop : t.countAll;
    $('countBtnIco').innerHTML = autoCounting ? ICO_PAUSE : ICO_PLAY;
    $('btnCountAll').setAttribute('aria-label', autoCounting ? t.stopLabel : t.countAllLabel);
  }

  function renderLearn() {
    var t = UI[lang];
    var item = NUMBERS[idx];
    var n = item.n;
    var other = lang === 'id' ? 'en' : 'id';
    var sayLabel = t.say(item.word[lang]);
    var tapLabel = t.numTap(item.word[lang]);

    stageEl.dataset.n = String(n);
    $('numGlyph').textContent = String(n);
    $('numDisplay').classList.toggle('two', n === 10);
    $('numDisplay').setAttribute('aria-label', tapLabel);
    $('numDisplay').title = tapLabel;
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
    $('numPrompt').textContent = t.prompt;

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
  /* 6. RENDER MODE TEBAK                                       */
  /* ---------------------------------------------------------- */
  function buildOptions(correct) {
    var pool = [];
    var k;
    for (k = 1; k <= 10; k++) if (k !== correct) pool.push(k);
    var near = pool.filter(function (v) { return Math.abs(v - correct) <= 3; });
    var source = near.length >= 2 ? near.slice() : pool.slice();
    var picked = [];
    while (picked.length < 2 && source.length) {
      var at = Math.floor(Math.random() * source.length);
      picked.push(source.splice(at, 1)[0]);
    }
    while (picked.length < 2) {
      var fallback = 1 + Math.floor(Math.random() * 10);
      if (fallback !== correct && picked.indexOf(fallback) < 0) picked.push(fallback);
    }
    return [correct].concat(picked).sort(function (a, b) { return a - b; });
  }

  function newQuiz() {
    var prevType = quiz ? quiz.type : null;
    var prevTarget = quiz ? quiz.target : null;
    var type = prevType === 'find' ? 'count' : (prevType === 'count' ? 'find' : (Math.random() < 0.5 ? 'find' : 'count'));
    var target = 1 + Math.floor(Math.random() * 10);
    var guard = 0;
    while (prevTarget !== null && target === prevTarget && guard < 30) {
      target = 1 + Math.floor(Math.random() * 10);
      guard++;
    }
    quiz = {
      type: type,
      target: target,
      options: buildOptions(target),
      solved: false,
      counted: []
    };
    for (var k = 0; k < target; k++) quiz.counted[k] = false;
    renderQuiz();
  }

  function updateQuizFeedback() {
    if (!quiz) return;
    var t = UI[lang];
    var fb = $('quizFeedback');
    var txt = $('quizFeedbackText');
    if (quiz.solved) {
      var word = NUMBERS[quiz.target - 1].word[lang];
      fb.dataset.tone = 'ok';
      txt.textContent = t.quizCorrect(quiz.target, word);
    } else {
      fb.dataset.tone = 'neutral';
      txt.textContent = t.quizInitial;
    }
  }

  function renderQuiz() {
    if (!quiz) return;
    var t = UI[lang];
    var item = NUMBERS[quiz.target - 1];
    var n = item.n;
    var word = item.word[lang];
    var other = item.word[lang === 'id' ? 'en' : 'id'];

    stageEl.removeAttribute('data-n');
    $('quizKicker').textContent = quiz.type === 'find' ? t.quizKickerFind : t.quizKickerCount;
    $('quizPrompt').textContent = quiz.type === 'find' ? t.promptFind(word) : t.promptCount;
    $('btnQuizSpeak').setAttribute('aria-label', t.quizSpeak);
    $('btnQuizSpeak').title = t.quizSpeak;

    if (quiz.type === 'find') {
      quizShowcaseEl.innerHTML = '<div class="quiz-word"><span class="quiz-word-main">' + word + '</span><span class="quiz-word-other">(' + other + ')</span></div>';
    } else {
      var html = '<div class="quiz-stars" role="group" aria-label="' + t.quizStarsLabel(n) + '">';
      for (var k = 0; k < n; k++) {
        var on = !!quiz.counted[k];
        html += '<button class="quiz-star' + (on ? ' on' : '') + '" type="button" data-index="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + t.star(k + 1) + '">' +
          '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#star-shape"></use></svg></button>';
      }
      html += '</div>';
      quizShowcaseEl.innerHTML = html;
    }

    quizAnswersEl.setAttribute('aria-label', t.choicesLabel);
    var answers = '';
    for (var j = 0; j < quiz.options.length; j++) {
      var v = quiz.options[j];
      var cls = 'answer-btn';
      if (quiz.solved && v === quiz.target) cls += ' correct';
      else if (quiz.solved) cls += ' dim';
      answers += '<button class="' + cls + '" type="button" data-value="' + v + '" aria-label="' + t.answerLabel(v) + '"' + (quiz.solved ? ' aria-disabled="true"' : '') + '>' + v + '</button>';
    }
    quizAnswersEl.innerHTML = answers;

    $('btnNextQuestion').hidden = !quiz.solved;
    $('quizHint').textContent = quiz.type === 'find' ? t.quizHintFind : t.quizHintCount;
    updateQuizFeedback();
  }

  function onQuizStarClick(e) {
    var btn = e.target;
    while (btn && btn !== quizShowcaseEl && !(btn.classList && btn.classList.contains('quiz-star'))) btn = btn.parentNode;
    if (!btn || btn === quizShowcaseEl || !quiz) return;
    var k = parseInt(btn.dataset.index, 10);
    if (isNaN(k) || k < 0 || k >= quiz.target) return;

    quiz.counted[k] = !quiz.counted[k];
    btn.classList.toggle('on', quiz.counted[k]);
    btn.setAttribute('aria-pressed', quiz.counted[k] ? 'true' : 'false');

    if (quiz.counted[k]) {
      var c = 0;
      for (var j = 0; j < quiz.target; j++) if (quiz.counted[j]) c++;
      playPop(c, true);
      speakNumber(c, 0.98);
    } else {
      playPop(0, false);
    }
  }

  function solveQuiz() {
    if (!quiz) return;
    quiz.solved = true;
    var btns = quizAnswersEl.querySelectorAll('.answer-btn');
    for (var k = 0; k < btns.length; k++) {
      var b = btns[k];
      b.classList.remove('wrong');
      b.setAttribute('aria-disabled', 'true');
      if (parseInt(b.dataset.value, 10) === quiz.target) b.classList.add('correct');
      else b.classList.add('dim');
    }
    $('btnNextQuestion').hidden = false;
    updateQuizFeedback();
    playCorrectChime();
    celebrate();
  }

  function markWrong(btn) {
    if (!quiz) return;
    var btns = quizAnswersEl.querySelectorAll('.answer-btn');
    for (var k = 0; k < btns.length; k++) btns[k].classList.remove('wrong');
    btn.classList.add('wrong');
    var t = UI[lang];
    var fb = $('quizFeedback');
    fb.dataset.tone = 'warn';
    $('quizFeedbackText').textContent = quiz.type === 'find' ? t.quizWrongFind : t.quizWrongCount;
    playGentleBoop();
  }

  function onAnswerClick(e) {
    var btn = e.target;
    while (btn && btn !== quizAnswersEl && !(btn.classList && btn.classList.contains('answer-btn'))) btn = btn.parentNode;
    if (!btn || btn === quizAnswersEl || !quiz || quiz.solved) return;
    var value = parseInt(btn.dataset.value, 10);
    if (isNaN(value)) return;
    if (value === quiz.target) solveQuiz();
    else markWrong(btn);
  }

  /* ---------------------------------------------------------- */
  /* 7. PERAYAAN & MODE                                         */
  /* ---------------------------------------------------------- */
  function clearConfetti() {
    var layer = $('confetti');
    if (layer) layer.innerHTML = '';
  }

  function celebrate() {
    var layer = $('confetti');
    if (!layer) return;
    layer.innerHTML = '';
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#ffd479', '#fb7185', '#38bdf8', '#4ade80', '#c084fc'];
    var token = String(Date.now()) + Math.random();
    layer.dataset.token = token;
    for (var k = 0; k < 14; k++) {
      var s = document.createElement('span');
      s.className = 'confetti';
      s.style.setProperty('--x', (18 + Math.random() * 64) + '%');
      s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      s.style.setProperty('--dy', (-45 - Math.random() * 80) + 'px');
      s.style.setProperty('--rot', (Math.random() * 180 - 90) + 'deg');
      s.style.setProperty('--delay', (Math.random() * 0.12) + 's');
      s.style.setProperty('--c', colors[k % colors.length]);
      s.style.setProperty('--size', (7 + Math.random() * 7) + 'px');
      s.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#star-shape"></use></svg>';
      layer.appendChild(s);
    }
    setTimeout(function () {
      if (layer.dataset.token === token) layer.innerHTML = '';
    }, 1400);
  }

  function updateLead() {
    $('lead').textContent = mode === 'learn' ? UI[lang].leadLearn : UI[lang].leadQuiz;
  }

  function updateTabUI() {
    var tabs = [[tabLearnEl, 'learn'], [tabQuizEl, 'quiz']];
    for (var k = 0; k < tabs.length; k++) {
      var btn = tabs[k][0];
      var on = tabs[k][1] === mode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
    }
    stageEl.setAttribute('aria-labelledby', mode === 'learn' ? 'tab-learn' : 'tab-quiz');
  }

  function setMode(nextMode, focusTab) {
    mode = nextMode === 'quiz' ? 'quiz' : 'learn';
    stopCount();
    stopSpeech();
    stageEl.dataset.mode = mode;
    learnViewEl.hidden = mode !== 'learn';
    quizViewEl.hidden = mode !== 'quiz';
    learnPanelEl.hidden = mode !== 'learn';
    updateTabUI();
    updateLead();

    if (mode === 'learn') {
      renderLearn();
    } else {
      if (!quiz) newQuiz();
      else renderQuiz();
    }

    if (focusTab) {
      var btn = mode === 'learn' ? tabLearnEl : tabQuizEl;
      btn.focus();
    }
  }

  /* ---------------------------------------------------------- */
  /* 8. BAHASA, TEMA, SUARA, NAVIGASI, HITUNG                   */
  /* ---------------------------------------------------------- */
  function updateThemeLabel() {
    var dark = root.dataset.theme !== 'light';
    var label = dark ? UI[lang].themeLight : UI[lang].themeDark;
    $('btnTheme').setAttribute('aria-label', label);
    $('btnTheme').title = label;
  }

  function updateSoundLabel() {
    var label = soundOn ? UI[lang].soundOn : UI[lang].soundOff;
    $('btnSound').setAttribute('aria-label', label);
    $('btnSound').title = label;
    $('btnSound').setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    root.dataset.sound = soundOn ? 'on' : 'off';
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
    $('appTitle').textContent = t.appTitle;
    $('tabLearnLabel').textContent = t.tabLearn;
    $('tabQuizLabel').textContent = t.tabQuiz;
    modeTabsEl.setAttribute('aria-label', t.tabsLabel);
    $('numPrompt').textContent = t.prompt;
    $('explain').textContent = t.explain;
    $('hintline').textContent = t.hint;
    $('creditLead').textContent = t.creditLead;
    $('nextQuestionText').textContent = t.nextQuestion;
    $('newQuestionText').textContent = t.newQuestion;
    $('btnNextQuestion').setAttribute('aria-label', t.nextQuestionLabel);
    $('btnNewQuestion').setAttribute('aria-label', t.newQuestionLabel);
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
    updateSoundLabel();
    updateLead();
    updateTabUI();

    if (mode === 'learn') renderLearn();
    else renderQuiz();
  }

  function resetCounted() {
    for (var k = 0; k < counted.length; k++) counted[k] = false;
    celebrated = false;
    clearConfetti();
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
    stopSpeech();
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
      playPop(next, true);
      speakNumber(next, 0.98);
      updateStatus();
      if (next >= n) {
        autoCounting = false;
        countTimer = null;
        syncCountBtn();
        return;
      }
      countTimer = setTimeout(tick, 520);
    }
    tick();
  }

  function onStarClick(e) {
    if (autoCounting) stopCount();
    var k = parseInt(e.currentTarget.dataset.index, 10);
    if (isNaN(k) || k >= NUMBERS[idx].n) return;
    counted[k] = !counted[k];
    if (counted[k]) {
      var c = currentCount();
      playPop(c, true);
      speakNumber(c, 0.98);
    } else {
      playPop(0, false);
    }
    updateStars();
    updateStatus();
  }

  function go(nextIdx) {
    stopCount();
    stopSpeech();
    idx = ((nextIdx % NUMBERS.length) + NUMBERS.length) % NUMBERS.length;
    resetCounted();
    renderLearn();
  }

  /* ---------------------------------------------------------- */
  /* 9. EVENT                                                   */
  /* ---------------------------------------------------------- */
  buildStars();
  buildMinis();

  $('btnPrev').addEventListener('click', function () { playSoftTap(); go(idx - 1); });
  $('btnNext').addEventListener('click', function () { playSoftTap(); go(idx + 1); });
  $('numDisplay').addEventListener('click', function () {
    var el = this;
    el.classList.remove('tapped');
    void el.offsetWidth;
    el.classList.add('tapped');
    playSoftTap();
    speakText(NUMBERS[idx].word[lang], lang, $('btnSay'));
  });
  $('btnSay').addEventListener('click', function () {
    playSoftTap();
    speakText(NUMBERS[idx].word[lang], lang, $('btnSay'));
  });
  $('btnCountAll').addEventListener('click', function () {
    if (autoCounting) stopCount();
    else startCount();
  });
  $('btnReset').addEventListener('click', function () {
    stopCount();
    stopSpeech();
    resetCounted();
    playSoftTap();
    updateStars();
    updateStatus();
  });

  tabLearnEl.addEventListener('click', function () { setMode('learn', false); });
  tabQuizEl.addEventListener('click', function () { setMode('quiz', false); });
  modeTabsEl.addEventListener('keydown', function (e) {
    if (e.target !== tabLearnEl && e.target !== tabQuizEl) return;
    var keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (keys.indexOf(e.key) < 0) return;
    e.preventDefault();
    var order = ['learn', 'quiz'];
    var cur = order.indexOf(mode);
    var next = cur;
    if (e.key === 'ArrowRight') next = (cur + 1) % order.length;
    else if (e.key === 'ArrowLeft') next = (cur - 1 + order.length) % order.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = order.length - 1;
    setMode(order[next], true);
  });

  $('btnQuizSpeak').addEventListener('click', function () {
    if (!quiz) return;
    var t = UI[lang];
    var word = NUMBERS[quiz.target - 1].word[lang];
    var text = quiz.type === 'find' ? t.promptFind(word) : t.promptCount;
    playSoftTap();
    speakText(text, lang, $('btnQuizSpeak'));
  });
  quizShowcaseEl.addEventListener('click', onQuizStarClick);
  quizAnswersEl.addEventListener('click', onAnswerClick);
  $('btnNextQuestion').addEventListener('click', function () {
    stopSpeech();
    newQuiz();
    try { $('quizPrompt').focus({ preventScroll: true }); } catch (e) { $('quizPrompt').focus(); }
  });
  $('btnNewQuestion').addEventListener('click', function () {
    stopSpeech();
    newQuiz();
  });

  var langBtns = document.querySelectorAll('.lang-btn');
  for (i = 0; i < langBtns.length; i++) {
    langBtns[i].addEventListener('click', function () {
      lang = this.dataset.lang === 'en' ? 'en' : 'id';
      store.set('littlelab.lang', lang);
      stopSpeech();
      applyLang();
    });
  }

  $('btnSound').addEventListener('click', function () {
    soundOn = !soundOn;
    store.set('littlelab.sound', soundOn ? 'on' : 'off');
    if (!soundOn) stopSpeech();
    updateSoundLabel();
    if (soundOn) playSoftTap();
  });

  $('btnTheme').addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    store.set('littlelab.theme', next);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'light' ? '#f7f3ea' : '#05081a');
    updateThemeLabel();
    playSoftTap();
  });

  /* geser di panggung + keyboard panah (hanya di mode Kenali) */
  var startX = null;
  stageEl.addEventListener('touchstart', function (e) {
    if (mode !== 'learn') return;
    startX = e.touches[0].clientX;
  }, { passive: true });
  stageEl.addEventListener('touchend', function (e) {
    if (mode !== 'learn' || startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 42) go(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  function inModeTabs(node) {
    while (node && node !== document) {
      if (node === modeTabsEl) return true;
      node = node.parentNode;
    }
    return false;
  }

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (mode !== 'learn') return;
    if (inModeTabs(e.target)) return;
    if (e.key === 'ArrowRight') go(idx + 1);
    else if (e.key === 'ArrowLeft') go(idx - 1);
  });

  applyLang();
})();
