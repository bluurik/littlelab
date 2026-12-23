/* ============================================================
   Petualangan Matematika · Little Lab
   Tiga kegiatan: Hitung (ten-frame), Pasangan angka, Tambah.
   Terinspirasi little_lab_math_adventure.html, diadaptasi ke
   sistem Little Lab: SVG hand-coded, ID/EN, tema terang/gelap,
   Web Speech + Web Audio lembut, tanpa skor, tanpa library.

   Tersimpan di localStorage:
   - littlelab.lang  : 'id' | 'en'
   - littlelab.theme : 'light' | 'dark'
   - littlelab.sound : 'on' | 'off'

   Dibuat untuk Besta.
   ============================================================ */
'use strict';

(function () {
  /* ---------------------------------------------------------- */
  /* 1. TEKS DUA BAHASA                                         */
  /* ---------------------------------------------------------- */
  const TEXT = {
    id: {
      docTitle: 'Petualangan Matematika · Little Lab',
      metaDesc: 'Petualangan Matematika · hitung benda, lengkapi pasangan angka, dan jumlahkan gambar. Tiga kegiatan seru, suara ID/EN, gratis, tanpa iklan, tanpa akun, tanpa skor.',
      brand: 'Petualangan Matematika',
      h1: 'Petualangan Matematika · Math Adventure',
      backLabel: 'Kembali ke Little Lab',
      langLabel: 'Bahasa',
      soundOn: 'Matikan suara',
      soundOff: 'Nyalakan suara',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      tabsLabel: 'Kegiatan matematika',
      tabCount: 'Hitung',
      tabBonds: 'Pasangan',
      tabAdd: 'Tambah',
      modeCount: 'Hitung',
      modeBonds: 'Pasangan angka',
      modeAdd: 'Tambah',
      leadCount: 'Ketuk tiap benda untuk menghitung, lalu pilih jawabannya.',
      leadBonds: 'Cari angka yang hilang supaya pasangannya lengkap.',
      leadAdd: 'Gabungkan dua kelompok, lalu pilih jumlah semuanya.',
      promptCount: 'Ada berapa {item}?',
      promptBonds: '{whole} terdiri dari {known} dan berapa?',
      promptAdd: 'Berapa {a} + {b}?',
      hintCount: 'Ketuk tiap {item} untuk menghitung, lalu pilih jawaban.',
      hintBonds: 'Ketuk jawaban yang membuat pasangan menjadi {whole}.',
      hintAdd: 'Hitung semua benda di kedua kelompok, lalu pilih jawabannya.',
      countGroupAria: 'Benda untuk dihitung',
      countTogether: 'Hitung bersama',
      counting: 'Menghitung…',
      countDone: 'Sekarang pilih jawabannya!',
      countAllTapped: 'Semua sudah dihitung! Sekarang pilih jawabannya.',
      itemAria: 'Ketuk {item} untuk menghitung',
      itemCounted: '{item}, hitungan ke-{n}',
      speakPrompt: 'Dengarkan pertanyaan',
      answersLabel: 'Pilihan jawaban',
      answerAria: 'Jawaban {n}',
      next: 'Soal berikutnya',
      newQuestion: 'Soal lain',
      praise: ['Hebat!', 'Bagus sekali!', 'Keren!', 'Yay, tepat!'],
      correctCountOne: 'Ada 1 {item}.',
      correctCount: 'Ada {n} {item}.',
      correctBonds: '{whole} = {partA} + {partB}.',
      correctAdd: '{a} + {b} = {sum}.',
      tryAgain: [
        'Belum tepat. Coba hitung lagi, ya!',
        'Hampir! Lihat gambarnya lagi, lalu coba lagi.',
        'Coba sekali lagi, kamu pasti bisa!',
      ],
      parentTitle: 'Catatan untuk orang tua',
      parentNote: 'Tiga kegiatan singkat untuk mengenal bilangan: menghitung benda di sepuluh bingkai, melengkapi pasangan angka, dan menjumlahkan dua kelompok. Tidak ada skor atau hukuman; jawaban keliru bisa dicoba lagi. Suara memakai Web Speech API dan nada lembut Web Audio, tanpa mengirim data anak ke mana pun.',
      madeLead: 'Dibuat untuk',
      footerNote: 'Tanpa iklan, tanpa akun, tanpa skor.',
    },
    en: {
      docTitle: 'Math Adventure · Little Lab',
      metaDesc: 'Math Adventure · count objects, complete number pairs, and add groups. Three playful activities, ID/EN sound, free, no ads, no account, no score.',
      brand: 'Math Adventure',
      h1: 'Petualangan Matematika · Math Adventure',
      backLabel: 'Back to Little Lab',
      langLabel: 'Language',
      soundOn: 'Mute sound',
      soundOff: 'Turn sound on',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      tabsLabel: 'Math activities',
      tabCount: 'Count',
      tabBonds: 'Pairs',
      tabAdd: 'Add',
      modeCount: 'Count',
      modeBonds: 'Number pairs',
      modeAdd: 'Add',
      leadCount: 'Tap each object to count, then pick the answer.',
      leadBonds: 'Find the missing number that completes the pair.',
      leadAdd: 'Join two groups, then pick the total.',
      promptCount: 'How many {item}?',
      promptBonds: '{whole} is made of {known} and what number?',
      promptAdd: 'What is {a} + {b}?',
      hintCount: 'Tap each {item} to count, then pick the answer.',
      hintBonds: 'Tap the answer that makes the pair total {whole}.',
      hintAdd: 'Count all the objects in both groups, then pick the answer.',
      countGroupAria: 'Objects to count',
      countTogether: 'Count together',
      counting: 'Counting…',
      countDone: 'Now pick the answer!',
      countAllTapped: 'All counted! Now pick the answer.',
      itemAria: 'Tap the {item} to count',
      itemCounted: '{item}, counted {n}',
      speakPrompt: 'Listen to the question',
      answersLabel: 'Answer choices',
      answerAria: 'Answer {n}',
      next: 'Next question',
      newQuestion: 'Another question',
      praise: ['Great job!', 'Awesome!', 'Well done!', 'Yay, that’s right!'],
      correctCountOne: 'There is 1 {item}.',
      correctCount: 'There are {n} {item}.',
      correctBonds: '{whole} = {partA} + {partB}.',
      correctAdd: '{a} + {b} = {sum}.',
      tryAgain: [
        'Not quite yet. Count again!',
        'Almost! Look at the picture and try again.',
        'Try once more, you can do it!',
      ],
      parentTitle: 'Note for grown-ups',
      parentNote: 'Three short number activities: counting objects in a ten-frame, completing number pairs, and adding two groups. There is no score and no penalty; a wrong answer can always be tried again. Sound uses Web Speech API and gentle Web Audio tones, with no child data sent anywhere.',
      madeLead: 'Made for',
      footerNote: 'No ads, no account, no score.',
    },
  };

  /* ---------------------------------------------------------- */
  /* 2. DATA                                                    */
  /* ---------------------------------------------------------- */
  const ITEMS = [
    { id: 'apel', art: 'item-apel', name: { id: 'apel', en: 'apple' }, plural: { id: 'apel', en: 'apples' } },
    { id: 'bintang', art: 'item-bintang', name: { id: 'bintang', en: 'star' }, plural: { id: 'bintang', en: 'stars' } },
    { id: 'bebek', art: 'item-bebek', name: { id: 'bebek', en: 'duck' }, plural: { id: 'bebek', en: 'ducks' } },
    { id: 'kue', art: 'item-kue', name: { id: 'kue', en: 'cookie' }, plural: { id: 'kue', en: 'cookies' } },
    { id: 'roket', art: 'item-roket', name: { id: 'roket', en: 'rocket' }, plural: { id: 'roket', en: 'rockets' } },
    { id: 'daun', art: 'item-daun', name: { id: 'daun', en: 'leaf' }, plural: { id: 'daun', en: 'leaves' } },
  ];

  const NUMBER_WORDS = {
    id: ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh'],
    en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
  };

  /* ---------------------------------------------------------- */
  /* 3. ELEMEN & STATE                                          */
  /* ---------------------------------------------------------- */
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const metaDesc = document.querySelector('meta[name="description"]');
  const els = {
    lead: document.getElementById('lead'),
    btnSound: document.getElementById('btnSound'),
    btnTheme: document.getElementById('btnTheme'),
    langSwitch: document.getElementById('langSwitch'),
    langBtns: Array.from(document.querySelectorAll('.lang-btn')),
    tabs: Array.from(document.querySelectorAll('.mode-tab')),
    panel: document.getElementById('gamePanel'),
    promptKicker: document.getElementById('promptKicker'),
    promptText: document.getElementById('promptText'),
    btnPrompt: document.getElementById('btnPrompt'),
    stage: document.getElementById('stage'),
    feedback: document.getElementById('feedback'),
    feedbackText: document.getElementById('feedbackText'),
    answers: document.getElementById('answers'),
    btnNext: document.getElementById('btnNext'),
    btnNew: document.getElementById('btnNew'),
  };

  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (error) { /* mode privat */ }
    },
  };

  let lang = store.get('littlelab.lang') === 'id' ? 'id' : 'en';
  let theme = store.get('littlelab.theme') === 'dark' ? 'dark' : 'light';
  let soundOn = store.get('littlelab.sound') !== 'off';
  let mode = 'count';
  let round = null;
  let solved = false;
  let tapped = new Map();
  let wrongCount = 0;
  let autoCounting = false;
  let autoToken = 0;
  let lastKey = '';
  let lastLine = '';

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = motionQuery.matches;
  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', (event) => { reduceMotion = event.matches; });
  }

  function t() {
    return TEXT[lang];
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function itemLabel(item, plural) {
    const names = plural ? item.plural : item.name;
    return names[lang];
  }

  function pickLine(list) {
    if (!list || !list.length) return '';
    let line = list[randInt(0, list.length - 1)];
    if (list.length > 1 && line === lastLine) {
      line = list[(list.indexOf(line) + 1) % list.length];
    }
    lastLine = line;
    return line;
  }

  function delay(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  /* ---------------------------------------------------------- */
  /* 4. SUARA WEB AUDIO & WEB SPEECH                            */
  /* ---------------------------------------------------------- */
  let audioCtx = null;

  function getAudioCtx() {
    if (!soundOn) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (error) {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, type, volume) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop(count) {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340 + count * 35, now);
    osc.frequency.exponentialRampToValueAtTime(620 + count * 45, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  function playSoftTap() {
    playTone(300, 0, 0.09, 'sine', 0.08);
  }

  function playGentleBoop() {
    if (!soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.linearRampToValueAtTime(190, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  function playCorrectChime() {
    if (!soundOn) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      playTone(freq, index * 0.07, 0.34, 'triangle', 0.13);
    });
  }

  function cancelSpeech() {
    if (!('speechSynthesis' in window)) return;
    try { window.speechSynthesis.cancel(); } catch (error) { /* diabaikan */ }
  }

  function speak(text) {
    if (!soundOn || !text || !('speechSynthesis' in window)) return;
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      if (synth.paused) synth.resume();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'id' ? 'id-ID' : 'en-US';
      utter.rate = 0.9;
      utter.pitch = 1.05;
      const voices = synth.getVoices();
      const want = lang === 'id' ? 'id' : 'en';
      const match = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith(want));
      if (match) utter.voice = match;
      synth.speak(utter);
    } catch (error) {
      /* Suara opsional; app tetap berjalan. */
    }
  }

  /* ---------------------------------------------------------- */
  /* 5. SOAL & PILIHAN JAWABAN                                  */
  /* ---------------------------------------------------------- */
  function buildChoices(correct, min, max) {
    const set = new Set([correct]);
    let guard = 0;
    while (set.size < 3 && guard < 80) {
      guard += 1;
      const offset = Math.random() < 0.5 ? randInt(-2, -1) : randInt(1, 2);
      let candidate = correct + offset;
      if (candidate < min || candidate > max || candidate === correct) {
        candidate = randInt(min, max);
      }
      if (candidate !== correct) set.add(candidate);
    }
    let fallback = min;
    while (set.size < 3 && fallback <= max) {
      set.add(fallback);
      fallback += 1;
    }
    const choices = Array.from(set);
    for (let i = choices.length - 1; i > 0; i -= 1) {
      const j = randInt(0, i);
      const temp = choices[i];
      choices[i] = choices[j];
      choices[j] = temp;
    }
    return choices;
  }

  function generateRound() {
    if (mode === 'count') {
      let target;
      let item;
      let key;
      let guard = 0;
      do {
        target = randInt(1, 10);
        item = ITEMS[randInt(0, ITEMS.length - 1)];
        key = 'count-' + target + '-' + item.id;
        guard += 1;
      } while (key === lastKey && guard < 30);
      lastKey = key;
      return { mode: 'count', answer: target, item, choices: buildChoices(target, 1, 10) };
    }

    if (mode === 'bonds') {
      let whole;
      let partA;
      let partB;
      let missingRight;
      let key;
      let guard = 0;
      do {
        whole = randInt(3, 10);
        partA = randInt(1, whole - 1);
        partB = whole - partA;
        missingRight = Math.random() < 0.5;
        key = 'bonds-' + whole + '-' + partA + '-' + missingRight;
        guard += 1;
      } while (key === lastKey && guard < 30);
      lastKey = key;
      const answer = missingRight ? partB : partA;
      const known = missingRight ? partA : partB;
      return {
        mode: 'bonds', whole, partA, partB, missingRight, known, answer,
        choices: buildChoices(answer, 1, 9),
      };
    }

    let a;
    let b;
    let itemA;
    let itemB;
    let key;
    let guard = 0;
    do {
      a = randInt(1, 5);
      b = randInt(1, 5);
      itemA = ITEMS[randInt(0, ITEMS.length - 1)];
      itemB = ITEMS[randInt(0, ITEMS.length - 1)];
      if (itemB.id === itemA.id) itemB = ITEMS[(ITEMS.indexOf(itemA) + 1) % ITEMS.length];
      key = 'add-' + a + '-' + b + '-' + itemA.id + '-' + itemB.id;
      guard += 1;
    } while (key === lastKey && guard < 30);
    lastKey = key;
    const sum = a + b;
    return { mode: 'add', a, b, sum, itemA, itemB, answer: sum, choices: buildChoices(sum, 2, 10) };
  }

  function describeRound() {
    const tr = t();
    if (mode === 'count') {
      const singular = itemLabel(round.item, false);
      const plural = itemLabel(round.item, true);
      const prompt = tr.promptCount.replace('{item}', plural);
      return {
        kicker: tr.modeCount,
        lead: tr.leadCount,
        prompt,
        hint: tr.hintCount.replace('{item}', singular),
      };
    }
    if (mode === 'bonds') {
      const prompt = tr.promptBonds
        .replace('{whole}', round.whole)
        .replace('{known}', round.known);
      return {
        kicker: tr.modeBonds,
        lead: tr.leadBonds,
        prompt,
        hint: tr.hintBonds.replace('{whole}', round.whole),
      };
    }
    const prompt = tr.promptAdd.replace('{a}', round.a).replace('{b}', round.b);
    return { kicker: tr.modeAdd, lead: tr.leadAdd, prompt, hint: tr.hintAdd };
  }

  /* ---------------------------------------------------------- */
  /* 6. RENDER: HITUNG                                          */
  /* ---------------------------------------------------------- */
  function renderCountStage() {
    const tr = t();
    const answer = round.answer;
    const itemText = itemLabel(round.item, false);
    let cells = '';
    for (let i = 0; i < 10; i += 1) {
      if (i < answer) {
        const order = solved ? i + 1 : (tapped.has(i) ? tapped.get(i) : 0);
        const counted = order > 0;
        const label = counted
          ? tr.itemCounted.replace('{item}', itemText).replace('{n}', order)
          : tr.itemAria.replace('{item}', itemText);
        const disabled = solved || autoCounting;
        cells += '<div class="tcell filled' + (counted ? ' counted' : '') + '" data-cell="' + i + '">'
          + '<button class="count-item" type="button" data-index="' + i + '" aria-label="' + esc(label) + '"' + (disabled ? ' disabled' : '') + '>'
          + '<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#' + round.item.art + '"></use></svg>'
          + '</button>'
          + '<span class="count-badge" aria-hidden="true">' + (counted ? order : '') + '</span>'
          + '</div>';
      } else {
        cells += '<div class="tcell empty" aria-hidden="true"></div>';
      }
    }
    let tools = '';
    if (!solved) {
      tools = '<div class="count-tools">'
        + '<button class="together-btn" id="btnCountAll" type="button"' + (autoCounting ? ' disabled' : '') + '>'
        + '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5Z" /></svg>'
        + '<span id="countAllLabel">' + esc(autoCounting ? tr.counting : tr.countTogether) + '</span>'
        + '</button></div>';
    }
    return '<div class="ten-frame" role="group" aria-label="' + esc(tr.countGroupAria) + '">' + cells + '</div>' + tools;
  }

  /* ---------------------------------------------------------- */
  /* 7. RENDER: PASANGAN ANGKA                                  */
  /* ---------------------------------------------------------- */
  function dotsMarkup(n, cx, baseY, small) {
    const maxCols = 5;
    const spacing = small ? 6 : 6.5;
    const rowGap = 7.2;
    const radius = small ? 2.3 : 2.6;
    const rows = Math.ceil(n / maxCols);
    let out = '';
    for (let row = 0; row < rows; row += 1) {
      const count = Math.min(maxCols, n - row * maxCols);
      const width = (count - 1) * spacing;
      for (let col = 0; col < count; col += 1) {
        const x = cx - width / 2 + col * spacing;
        const y = baseY + row * rowGap;
        out += '<circle class="bond-dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + radius + '" />';
      }
    }
    return out;
  }

  function renderBondsStage() {
    const r = round;
    const leftMissing = !r.missingRight;
    const rightMissing = r.missingRight;

    function partGroup(side, cx, value, isMissing) {
      const hideValue = isMissing && !solved;
      const reveal = isMissing && solved;
      const cls = 'bond-part-group ' + side + (hideValue ? ' missing' : '') + (reveal ? ' solved' : '');
      let inner = '<circle class="bond-part" cx="' + cx + '" cy="182" r="46" />';
      if (hideValue) {
        inner += '<text class="bond-num bond-question" x="' + cx + '" y="182" text-anchor="middle" dominant-baseline="central">?</text>';
      } else {
        inner += '<text class="bond-num bond-text" x="' + cx + '" y="170" text-anchor="middle" dominant-baseline="central">' + value + '</text>';
        inner += dotsMarkup(value, cx, 198, true);
      }
      return '<g class="' + cls + '">' + inner + '</g>';
    }

    const leftValue = leftMissing ? r.answer : r.partA;
    const rightValue = rightMissing ? r.answer : r.partB;

    return '<div class="bond-wrap">'
      + '<svg class="bond-svg" viewBox="0 0 320 240" aria-hidden="true" focusable="false">'
      + '<line class="bond-link" x1="160" y1="106" x2="80" y2="146" />'
      + '<line class="bond-link" x1="160" y1="106" x2="240" y2="146" />'
      + '<g class="bond-whole-group">'
      + '<circle class="bond-whole" cx="160" cy="62" r="48" />'
      + '<text class="bond-num bond-text" x="160" y="52" text-anchor="middle" dominant-baseline="central">' + r.whole + '</text>'
      + dotsMarkup(r.whole, 160, 80, false)
      + '</g>'
      + partGroup('left', 78, leftValue, leftMissing)
      + partGroup('right', 242, rightValue, rightMissing)
      + '</svg></div>';
  }

  /* ---------------------------------------------------------- */
  /* 8. RENDER: TAMBAH                                          */
  /* ---------------------------------------------------------- */
  function itemSvg(item) {
    return '<svg class="item-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#' + item.art + '"></use></svg>';
  }

  function renderAddStage() {
    const r = round;
    if (solved) {
      let cells = '';
      for (let i = 0; i < 10; i += 1) {
        if (i < r.a) {
          cells += '<div class="tcell filled from-a" style="--i:' + i + '" aria-hidden="true">' + itemSvg(r.itemA) + '</div>';
        } else if (i < r.sum) {
          cells += '<div class="tcell filled from-b" style="--i:' + i + '" aria-hidden="true">' + itemSvg(r.itemB) + '</div>';
        } else {
          cells += '<div class="tcell empty" aria-hidden="true"></div>';
        }
      }
      return '<div class="add-wrap">'
        + '<p class="equation" aria-hidden="true">'
        + '<span class="eq-a">' + r.a + '</span><span class="eq-op">+</span>'
        + '<span class="eq-b">' + r.b + '</span><span class="eq-op">=</span>'
        + '<span class="eq-sum">' + r.sum + '</span></p>'
        + '<div class="ten-frame combined" aria-hidden="true">' + cells + '</div>'
        + '</div>';
    }

    let groupA = '';
    let groupB = '';
    for (let i = 0; i < r.a; i += 1) groupA += itemSvg(r.itemA);
    for (let i = 0; i < r.b; i += 1) groupB += itemSvg(r.itemB);
    return '<div class="add-wrap">'
      + '<p class="equation" aria-hidden="true">'
      + '<span class="eq-a">' + r.a + '</span><span class="eq-op">+</span>'
      + '<span class="eq-b">' + r.b + '</span><span class="eq-op">=</span>'
      + '<span class="eq-q">?</span></p>'
      + '<div class="add-groups" aria-hidden="true">'
      + '<div class="add-group a">' + groupA + '</div>'
      + '<span class="add-plus" aria-hidden="true">+</span>'
      + '<div class="add-group b">' + groupB + '</div>'
      + '</div></div>';
  }

  function renderStage() {
    if (!round) return;
    if (mode === 'count') els.stage.innerHTML = renderCountStage();
    else if (mode === 'bonds') els.stage.innerHTML = renderBondsStage();
    else els.stage.innerHTML = renderAddStage();
  }

  /* ---------------------------------------------------------- */
  /* 9. RENDER: JAWABAN & STATUS                                */
  /* ---------------------------------------------------------- */
  function renderAnswers() {
    const tr = t();
    els.answers.dataset.solved = solved ? 'true' : 'false';
    els.answers.innerHTML = round.choices.map((value) => {
      const isCorrect = solved && value === round.answer;
      const isWrong = solved && value !== round.answer;
      const classes = 'answer-btn' + (isCorrect ? ' correct' : '');
      const attrs = isWrong
        ? ' disabled'
        : (isCorrect ? ' aria-disabled="true"' : '');
      return '<button class="' + classes + '" type="button" data-value="' + value
        + '" aria-label="' + esc(tr.answerAria.replace('{n}', value)) + '"' + attrs + '>' + value + '</button>';
    }).join('');
  }

  function setFeedback(text, tone) {
    els.feedbackText.textContent = text;
    els.feedback.dataset.tone = tone || 'neutral';
  }

  function buildSolvedFeedback(praise) {
    const tr = t();
    if (mode === 'count') {
      const n = round.answer;
      const item = itemLabel(round.item, n !== 1);
      const template = n === 1 && tr.correctCountOne ? tr.correctCountOne : tr.correctCount;
      const sentence = template.replace('{n}', n).replace('{item}', item);
      return praise + ' ' + sentence;
    }
    if (mode === 'bonds') {
      return praise + ' ' + tr.correctBonds
        .replace('{whole}', round.whole)
        .replace('{partA}', round.partA)
        .replace('{partB}', round.partB);
    }
    return praise + ' ' + tr.correctAdd
      .replace('{a}', round.a)
      .replace('{b}', round.b)
      .replace('{sum}', round.sum);
  }

  function updateModeTabs() {
    for (const tab of els.tabs) {
      const active = tab.dataset.mode === mode;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    els.panel.dataset.mode = mode;
    els.panel.setAttribute('aria-labelledby', 'tab-' + mode);
  }

  function renderAll() {
    if (!round) return;
    updateModeTabs();
    const info = describeRound();
    els.lead.textContent = info.lead;
    els.promptKicker.textContent = info.kicker;
    els.promptText.textContent = info.prompt;
    renderStage();
    renderAnswers();
    if (solved) {
      setFeedback(buildSolvedFeedback(pickLine(t().praise)), 'ok');
      els.btnNext.hidden = false;
      els.btnNew.hidden = true;
    } else {
      setFeedback(info.hint, 'neutral');
      els.btnNext.hidden = true;
      els.btnNew.hidden = false;
    }
  }

  /* ---------------------------------------------------------- */
  /* 10. INTERAKSI HITUNG                                       */
  /* ---------------------------------------------------------- */
  function stopAutoCount() {
    autoToken += 1;
    if (!autoCounting) return;
    autoCounting = false;
    const btn = document.getElementById('btnCountAll');
    const label = document.getElementById('countAllLabel');
    if (btn) btn.disabled = false;
    if (label) label.textContent = t().countTogether;
    if (els.stage) {
      els.stage.querySelectorAll('.count-item').forEach((itemBtn) => { itemBtn.disabled = false; });
      els.stage.querySelectorAll('.tcell.scanning').forEach((cell) => cell.classList.remove('scanning'));
    }
  }

  function handleCountTap(index) {
    if (mode !== 'count' || solved || autoCounting || !round) return;
    if (index < 0 || index >= round.answer) return;
    const itemText = itemLabel(round.item, false);
    if (tapped.has(index)) {
      playSoftTap();
      return;
    }
    const order = tapped.size + 1;
    tapped.set(index, order);
    const cell = els.stage.querySelector('.tcell[data-cell="' + index + '"]');
    if (cell) {
      const btn = cell.querySelector('.count-item');
      const badge = cell.querySelector('.count-badge');
      cell.classList.add('counted');
      if (badge) badge.textContent = String(order);
      if (btn) {
        btn.setAttribute('aria-label', t().itemCounted.replace('{item}', itemText).replace('{n}', order));
      }
      cell.classList.remove('pop');
      void cell.offsetWidth;
      cell.classList.add('pop');
      window.setTimeout(() => cell.classList.remove('pop'), 320);
    }
    playPop(order);
    speak(NUMBER_WORDS[lang][order]);
    if (order === round.answer) {
      setFeedback(t().countAllTapped, 'neutral');
    }
  }

  async function startAutoCount() {
    if (mode !== 'count' || solved || autoCounting || !round) return;
    stopAutoCount();
    const token = autoToken;
    autoCounting = true;
    const target = round.answer;
    const itemText = itemLabel(round.item, false);
    const btn = document.getElementById('btnCountAll');
    const label = document.getElementById('countAllLabel');
    if (btn) btn.disabled = true;
    if (label) label.textContent = t().counting;
    els.stage.querySelectorAll('.count-item').forEach((itemBtn) => { itemBtn.disabled = true; });
    tapped.clear();
    els.stage.querySelectorAll('.tcell.filled').forEach((cell) => {
      cell.classList.remove('counted');
      const badge = cell.querySelector('.count-badge');
      if (badge) badge.textContent = '';
    });
    const wait = reduceMotion ? 300 : 520;
    for (let i = 0; i < target; i += 1) {
      if (token !== autoToken) return;
      const cell = els.stage.querySelector('.tcell[data-cell="' + i + '"]');
      const itemBtn = cell ? cell.querySelector('.count-item') : null;
      if (!cell || !itemBtn) break;
      els.stage.querySelectorAll('.tcell.scanning').forEach((other) => other.classList.remove('scanning'));
      cell.classList.add('scanning', 'counted');
      tapped.set(i, i + 1);
      const badge = cell.querySelector('.count-badge');
      if (badge) badge.textContent = String(i + 1);
      itemBtn.setAttribute('aria-label', t().itemCounted.replace('{item}', itemText).replace('{n}', i + 1));
      playPop(i + 1);
      speak(NUMBER_WORDS[lang][i + 1]);
      cell.classList.remove('pop');
      void cell.offsetWidth;
      cell.classList.add('pop');
      await delay(wait);
      if (token !== autoToken) return;
    }
    if (token !== autoToken) return;
    els.stage.querySelectorAll('.tcell.scanning').forEach((cell) => cell.classList.remove('scanning'));
    autoCounting = false;
    if (btn) btn.disabled = false;
    if (label) label.textContent = t().countTogether;
    els.stage.querySelectorAll('.count-item').forEach((itemBtn) => { itemBtn.disabled = false; });
    setFeedback(t().countDone, 'neutral');
  }

  /* ---------------------------------------------------------- */
  /* 11. INTERAKSI JAWABAN & RONDE                              */
  /* ---------------------------------------------------------- */
  function handleAnswer(value, btn) {
    if (solved || !round) return;
    if (autoCounting) stopAutoCount();
    if (value === round.answer) {
      solved = true;
      playCorrectChime();
      els.answers.dataset.solved = 'true';
      els.answers.querySelectorAll('.answer-btn').forEach((answerBtn) => {
        const val = Number(answerBtn.dataset.value);
        answerBtn.classList.remove('wrong');
        if (val === round.answer) {
          answerBtn.classList.add('correct');
          answerBtn.setAttribute('aria-disabled', 'true');
        } else {
          answerBtn.disabled = true;
        }
      });
      renderStage();
      const text = buildSolvedFeedback(pickLine(t().praise));
      setFeedback(text, 'ok');
      els.btnNext.hidden = false;
      els.btnNew.hidden = true;
      speak(text);
    } else {
      wrongCount += 1;
      playGentleBoop();
      btn.classList.remove('wrong');
      void btn.offsetWidth;
      btn.classList.add('wrong');
      window.setTimeout(() => btn.classList.remove('wrong'), 460);
      setFeedback(pickLine(t().tryAgain), 'warn');
    }
  }

  function focusPromptHeading() {
    try {
      els.promptText.focus({ preventScroll: true });
    } catch (error) {
      els.promptText.focus();
    }
  }

  function newRound(focusPrompt) {
    stopAutoCount();
    cancelSpeech();
    solved = false;
    tapped = new Map();
    wrongCount = 0;
    round = generateRound();
    els.btnNext.hidden = true;
    els.btnNew.hidden = false;
    renderAll();
    if (focusPrompt) focusPromptHeading();
  }

  function selectMode(nextMode, focusTab) {
    if (nextMode !== 'count' && nextMode !== 'bonds' && nextMode !== 'add') return;
    if (nextMode === mode) {
      if (focusTab) {
        const active = document.getElementById('tab-' + mode);
        if (active) active.focus();
      }
      return;
    }
    stopAutoCount();
    cancelSpeech();
    mode = nextMode;
    newRound(false);
    if (focusTab) {
      const active = document.getElementById('tab-' + mode);
      if (active) active.focus();
    }
  }

  /* ---------------------------------------------------------- */
  /* 12. TEMA, BAHASA, SUARA                                    */
  /* ---------------------------------------------------------- */
  function applyTheme() {
    root.dataset.theme = theme;
    root.dataset.sound = soundOn ? 'on' : 'off';
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#070b1c' : '#f7f3ea');

    const themeLabel = theme === 'dark' ? t().themeToLight : t().themeToDark;
    els.btnTheme.setAttribute('aria-label', themeLabel);
    els.btnTheme.title = themeLabel;

    const soundLabel = soundOn ? t().soundOn : t().soundOff;
    els.btnSound.setAttribute('aria-pressed', String(soundOn));
    els.btnSound.setAttribute('aria-label', soundLabel);
    els.btnSound.title = soundLabel;
  }

  function applyStaticTexts() {
    const tr = t();
    document.title = tr.docTitle;
    if (metaDesc) metaDesc.setAttribute('content', tr.metaDesc);

    for (const node of document.querySelectorAll('[data-i18n]')) {
      const key = node.dataset.i18n;
      if (key && Object.prototype.hasOwnProperty.call(tr, key)) node.textContent = tr[key];
    }
    for (const node of document.querySelectorAll('[data-i18n-aria]')) {
      const key = node.dataset.i18nAria;
      if (key && Object.prototype.hasOwnProperty.call(tr, key)) node.setAttribute('aria-label', tr[key]);
    }

    els.langSwitch.setAttribute('aria-label', tr.langLabel);
    for (const btn of els.langBtns) {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    }

    els.btnPrompt.setAttribute('aria-label', tr.speakPrompt);
    els.btnPrompt.title = tr.speakPrompt;
  }

  function applyLang(next) {
    lang = next === 'id' ? 'id' : 'en';
    root.lang = lang;
    root.dataset.lang = lang;
    store.set('littlelab.lang', lang);
    cancelSpeech();
    stopAutoCount();
    applyStaticTexts();
    applyTheme();
    if (round) renderAll();
  }

  /* ---------------------------------------------------------- */
  /* 13. EVENT & INISIALISASI                                   */
  /* ---------------------------------------------------------- */
  function initEvents() {
    els.btnPrompt.addEventListener('click', () => {
      if (!round) return;
      playSoftTap();
      speak(describeRound().prompt);
    });

    els.btnSound.addEventListener('click', () => {
      soundOn = !soundOn;
      store.set('littlelab.sound', soundOn ? 'on' : 'off');
      if (!soundOn) cancelSpeech();
      applyTheme();
      if (soundOn) playSoftTap();
    });

    els.btnTheme.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      store.set('littlelab.theme', theme);
      applyTheme();
    });

    for (const btn of els.langBtns) {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang !== lang) applyLang(btn.dataset.lang);
      });
    }

    for (const tab of els.tabs) {
      tab.addEventListener('click', () => selectMode(tab.dataset.mode, false));
    }

    const tablist = document.getElementById('modeTabs');
    if (tablist) {
      tablist.addEventListener('keydown', (event) => {
        const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        const modes = ['count', 'bonds', 'add'];
        let idx = modes.indexOf(mode);
        if (event.key === 'ArrowRight') idx = (idx + 1) % modes.length;
        else if (event.key === 'ArrowLeft') idx = (idx - 1 + modes.length) % modes.length;
        else if (event.key === 'Home') idx = 0;
        else if (event.key === 'End') idx = modes.length - 1;
        selectMode(modes[idx], true);
      });
    }

    els.stage.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const itemBtn = target.closest('.count-item');
      if (itemBtn) {
        handleCountTap(Number(itemBtn.dataset.index));
        return;
      }
      const together = target.closest('#btnCountAll');
      if (together) startAutoCount();
    });

    els.answers.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const btn = target.closest('.answer-btn');
      if (btn) handleAnswer(Number(btn.dataset.value), btn);
    });

    els.btnNext.addEventListener('click', () => newRound(true));
    els.btnNew.addEventListener('click', () => newRound(true));
  }

  function init() {
    if (!('speechSynthesis' in window)) els.btnPrompt.hidden = true;
    initEvents();
    round = generateRound();
    applyLang(lang);
  }

  init();
})();
