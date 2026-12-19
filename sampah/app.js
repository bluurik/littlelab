/* Pilah Sampah · Little Lab
   Memilah sampah organik vs anorganik: ketuk tong atau geser
   sampahnya. Tanpa skor, semua percobaan dirayakan. */
(function () {
  'use strict';

  /* Ilustrasi SVG digambar tangan, gaya sama dengan app lain */
  var ART = {
    banana: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M50 34c-3 14-12 24-26 29 3 6 10 9 18 8 14-2 24-13 27-29" fill="#ffd94d"/>' +
      '<path d="M50 34c0 15-6 27-18 35 11 2 22-4 28-16 4-7 4-14 1-20" fill="#ffe98a"/>' +
      '<path d="M50 34c3 14 12 24 26 29-3 6-10 9-18 8" fill="#ffd94d"/>' +
      '<path d="M50 34c-1-8 1-14 6-19 4 3 6 9 5 15" fill="#8a5a2b"/>' +
      '<path d="M50 36v30" fill="none" stroke="#e8b93b" stroke-width="3"/>' +
      '<circle cx="42" cy="58" r="2" fill="#c98f1b" stroke="none"/><circle cx="60" cy="52" r="2" fill="#c98f1b" stroke="none"/></g></svg>',
    leaf: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M78 18C50 22 28 42 24 72c30-2 50-24 54-54Z" fill="#e8a13c"/>' +
      '<path d="M78 18C62 40 46 56 26 70" fill="none" stroke="#b96f16" stroke-width="3.4"/>' +
      '<path d="M60 34l-2 12M46 48l-1 12M66 30l-12 3M52 44l-12 2" fill="none" stroke="#b96f16" stroke-width="2.8"/>' +
      '<path d="M26 70c-4 6-8 10-13 12" fill="none" stroke="#8a5a2b" stroke-width="4"/>' +
      '<path d="M40 32c6-4 13-6 20-6" fill="none" stroke="#ffcf8a" stroke-width="3.6"/></g></svg>',
    apple: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M50 28c0-8 2-13 7-17" fill="none" stroke="#8a5a2b" stroke-width="5"/>' +
      '<path d="M56 18c7-7 16-5 19-2-3 8-12 11-19 6Z" fill="#5fcf6a"/>' +
      '<path d="M34 30c-8 6-10 18-5 28 4 9 12 15 21 15s17-6 21-15c5-10 3-22-5-28-6 7-10 10-16 10s-10-3-16-10Z" fill="#fff6e5"/>' +
      '<path d="M34 30c-8 6-10 18-5 28 2 4 4 7 7 10-3-13-1-26 6-36-3 0-5-1-8-2Z" fill="#ff5d68"/>' +
      '<path d="M66 30c8 6 10 18 5 28-2 4-4 7-7 10 3-13 1-26-6-36 3 0 5-1 8-2Z" fill="#ff5d68"/>' +
      '<ellipse cx="50" cy="58" rx="6" ry="8" fill="#f2d8a7"/><circle cx="50" cy="58" r="2.6" fill="#6b4423" stroke="none"/></g></svg>',
    fishbone: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M16 50h56" fill="none" stroke="#a9bde0" stroke-width="7"/>' +
      '<path d="M72 50l16-14v28Z" fill="#a9bde0"/>' +
      '<path d="M28 50l-7-13M28 50l-7 13M42 50l-7-15M42 50l-7 15M56 50l-7-13M56 50l-7 13" fill="none" stroke="#a9bde0" stroke-width="5"/>' +
      '<circle cx="16" cy="50" r="10" fill="#cdd9f2"/><circle cx="13" cy="47" r="2.2" fill="#2b3654" stroke="none"/>' +
      '<path d="M8 56c3 2 6 2 9 0" fill="none" stroke="#2b3654" stroke-width="2.4"/></g></svg>',
    bottle: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="42" y="8" width="16" height="10" rx="3" fill="#4cc9f0"/>' +
      '<path d="M44 18h12v8c8 4 12 10 12 20v34a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V46c0-10 4-16 12-20Z" fill="#bfe9ff"/>' +
      '<path d="M32 58h36v14H32Z" fill="#4cc9f0"/>' +
      '<path d="M40 65h20" stroke="#ffffff" stroke-width="3.4"/>' +
      '<path d="M39 34c-3 5-4 10-4 16" fill="none" stroke="#ffffff" stroke-width="3.6"/></g></svg>',
    can: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M30 24h40v52a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z" fill="#a9bde0"/>' +
      '<ellipse cx="50" cy="24" rx="20" ry="7" fill="#cdd9f2"/>' +
      '<ellipse cx="50" cy="24" rx="9" ry="3.4" fill="#c9d4e8"/>' +
      '<path d="M30 42h40v22H30Z" fill="#ff6b6b"/>' +
      '<path d="M38 53h24" stroke="#ffffff" stroke-width="4"/>' +
      '<path d="M37 32v40" fill="none" stroke="#ffffff" stroke-width="3.6"/></g></svg>',
    bag: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M36 30c0-9 6-15 14-15s14 6 14 15" fill="none" stroke="#8a5a2b" stroke-width="4.5"/>' +
      '<path d="M28 32h44l5 48a7 7 0 0 1-7 8H30a7 7 0 0 1-7-8Z" fill="#ffe3ee"/>' +
      '<path d="M28 32h44l1.4 13H26.6Z" fill="#ffb3cd"/>' +
      '<path d="M50 56c-5-6-14-5-16 2-2 8 7 14 16 20 9-6 18-12 16-20-2-7-11-8-16-2Z" fill="#ff8fb3"/></g></svg>',
    cardboard: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 40l28-14 28 14v36l-28 14-28-14Z" fill="#e8b877"/>' +
      '<path d="M22 40l28 14 28-14M50 54v36" fill="none" stroke="#b97e3c" stroke-width="3.4"/>' +
      '<path d="M22 40l-8-12 28-13 8 11M78 40l8-12-28-13-8 11" fill="#f2cd97"/>' +
      '<path d="M36 70l10 5M64 70l-10 5" fill="none" stroke="#b97e3c" stroke-width="3"/></g></svg>'
  };

  var ITEMS = [
    { id: 'banana', type: 'organic', name: { id: 'Kulit Pisang', en: 'Banana Peel' },
      fact: { id: 'Kulit pisang bisa jadi pupuk untuk tanaman!', en: 'Banana peels can turn into plant food!' } },
    { id: 'bottle', type: 'inorganic', name: { id: 'Botol Plastik', en: 'Plastic Bottle' },
      fact: { id: 'Botol plastik bisa didaur ulang jadi benda baru.', en: 'Plastic bottles can be recycled into new things.' } },
    { id: 'leaf', type: 'organic', name: { id: 'Daun Kering', en: 'Dry Leaf' },
      fact: { id: 'Daun kering mudah hancur kembali ke tanah.', en: 'Dry leaves easily break down into soil.' } },
    { id: 'can', type: 'inorganic', name: { id: 'Kaleng Bekas', en: 'Soda Can' },
      fact: { id: 'Kaleng terbuat dari logam yang bisa didaur ulang.', en: 'Cans are made of metal that can be recycled.' } },
    { id: 'apple', type: 'organic', name: { id: 'Sisa Apel', en: 'Apple Core' },
      fact: { id: 'Sisa apel bisa membusuk jadi kompos.', en: 'Apple cores can rot into compost.' } },
    { id: 'bag', type: 'inorganic', name: { id: 'Kantong Plastik', en: 'Plastic Bag' },
      fact: { id: 'Kantong plastik lama sekali hancurnya, jadi pakai tas kain yuk!', en: 'Plastic bags take a very long time to break down, so let’s use a cloth bag!' } },
    { id: 'fishbone', type: 'organic', name: { id: 'Tulang Ikan', en: 'Fish Bone' },
      fact: { id: 'Tulang ikan berasal dari alam dan bisa membusuk.', en: 'Fish bones come from nature and can rot away.' } },
    { id: 'cardboard', type: 'inorganic', name: { id: 'Kardus', en: 'Cardboard Box' },
      fact: { id: 'Kardus bisa didaur ulang jadi kertas baru.', en: 'Cardboard can be recycled into new paper.' } }
  ];

  var UI = {
    id: {
      title: 'Pilah Sampah', subtitle: 'Masukkan sampah ke tong yang benar!',
      themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap',
      prompt: 'Sampah ini masuk tong mana ya?',
      organic: 'Organik', organicSub: 'dari alam',
      inorganic: 'Anorganik', inorganicSub: 'bisa didaur ulang',
      hint: 'Ketuk tongnya, atau geser sampahnya ke tong.',
      correct: function (name, bin) { return 'Betul! ' + name + ' masuk tong ' + bin.toLowerCase() + '.'; },
      wrong: 'Coba tong yang lain yuk!',
      finish: 'Hebat! Semua sampah sudah rapi!',
      again: 'Main Lagi',
      parentTitle: 'Untuk orang tua',
      parentText: 'Sampah organik berasal dari alam, kulit buah, daun, sisa makanan, dan bisa membusuk jadi kompos untuk tanaman. Sampah anorganik seperti plastik, kaleng, dan kardus tidak membusuk, tapi banyak yang bisa didaur ulang jadi benda baru. Ajak anak memilah sampah sungguhan di rumah dengan dua wadah sederhana; mulai dari yang aman dan bersih, seperti kulit pisang dan botol plastik kosong.'
    },
    en: {
      title: 'Sort the Trash', subtitle: 'Put the trash in the right bin!',
      themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
      prompt: 'Which bin does this go in?',
      organic: 'Organic', organicSub: 'from nature',
      inorganic: 'Inorganic', inorganicSub: 'can be recycled',
      hint: 'Tap a bin, or drag the trash onto a bin.',
      correct: function (name, bin) { return 'That’s right! ' + name + ' goes in the ' + bin.toLowerCase() + ' bin.'; },
      wrong: 'Try the other bin!',
      finish: 'Great! All the trash is sorted!',
      again: 'Play Again',
      parentTitle: 'For grown-ups',
      parentText: 'Organic trash comes from nature, fruit peels, leaves, leftover food, and can rot into compost for plants. Inorganic trash like plastic, cans, and cardboard does not rot, but much of it can be recycled into new things. Invite your child to sort real trash at home with two simple containers; start with safe, clean items like a banana peel and an empty plastic bottle.'
    }
  };

  var lang = 'en', theme = 'light';
  try {
    if (localStorage.getItem('littlelab.lang') === 'id') lang = 'id';
    if (localStorage.getItem('littlelab.theme') === 'dark') theme = 'dark';
  } catch (e) {}

  var $ = function (id) { return document.getElementById(id); };
  var itemEl = $('item'), itemArt = $('itemArt'), itemName = $('itemName'), itemSub = $('itemSub');
  var toastEl = $('toast'), dotsEl = $('dots'), finishEl = $('finish'), burstEl = $('burst');
  var bins = { organic: $('binOrganic'), inorganic: $('binInorganic') };
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var queue = [], index = 0, wrongTries = 0, busy = false, finished = false;

  function T() { return UI[lang]; }
  function other() { return lang === 'id' ? 'en' : 'id'; }
  function current() { return queue[index]; }

  function speak(text) {
    if (!text) return;
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = 0.88; u.pitch = 1.1;
      var voices = window.speechSynthesis.getVoices();
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(u.lang.slice(0, 2)) === 0) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* Suara WebAudio sederhana, tanpa file */
  var audioCtx = null;
  function tone(freq, start, dur, type, vol) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      var t0 = audioCtx.currentTime + start;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.14, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  function ding() { tone(880, 0, 0.22); tone(1318, 0.1, 0.3); }
  function boop() { tone(220, 0, 0.22, 'sine', 0.1); tone(185, 0.12, 0.26, 'sine', 0.09); }
  function fanfare() { tone(659, 0, 0.25); tone(880, 0.14, 0.25); tone(1175, 0.28, 0.45); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function renderDots() {
    var html = '';
    for (var i = 0; i < queue.length; i++) {
      var cls = 'dot' + (i < index ? ' done' : (i === index && !finished ? ' now' : ''));
      html += '<span class="' + cls + '"></span>';
    }
    dotsEl.innerHTML = html;
  }

  function showToast(text) {
    toastEl.textContent = text || '';
    toastEl.classList.toggle('show', !!text);
  }

  function renderItem(pop) {
    var it = current();
    if (!it) return;
    itemArt.innerHTML = ART[it.id];
    itemName.textContent = it.name[lang];
    itemSub.textContent = it.name[other()];
    itemEl.setAttribute('aria-label', it.name[lang]);
    itemEl.style.transform = '';
    itemEl.style.opacity = '';
    itemEl.classList.remove('fly', 'snap');
    if (pop && !reducedMotion) {
      itemEl.classList.remove('pop'); void itemEl.offsetWidth; itemEl.classList.add('pop');
    }
    renderDots();
  }

  function starBurst() {
    if (reducedMotion) return;
    var star = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8Z"/></svg>';
    var html = '';
    for (var i = 0; i < 10; i++) {
      var ang = (i / 10) * Math.PI * 2;
      var dist = 84 + (i % 3) * 26;
      html += star.replace('<svg', '<svg style="--tx:' + Math.round(Math.cos(ang) * dist) +
        'px;--ty:' + Math.round(Math.sin(ang) * dist) + 'px"');
    }
    burstEl.innerHTML = html;
    burstEl.classList.remove('go'); void burstEl.offsetWidth; burstEl.classList.add('go');
  }

  function clearPulse() {
    bins.organic.classList.remove('pulse');
    bins.inorganic.classList.remove('pulse');
  }

  function sort(binType) {
    if (busy || finished || !current()) return;
    var it = current();
    if (it.type === binType) {
      busy = true;
      clearPulse();
      ding();
      starBurst();
      var bin = bins[binType];
      bin.classList.remove('happy'); void bin.offsetWidth; bin.classList.add('happy');
      /* sampah terbang masuk tong */
      var ir = itemEl.getBoundingClientRect(), br = bin.getBoundingClientRect();
      var dx = (br.left + br.width / 2) - (ir.left + ir.width / 2);
      var dy = (br.top + br.height / 2) - (ir.top + ir.height / 2);
      itemEl.classList.remove('snap');
      itemEl.classList.add('fly');
      itemEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(0.25) rotate(14deg)';
      itemEl.style.opacity = '0';
      var msg = T().correct(it.name[lang], binType === 'organic' ? T().organic : T().inorganic);
      showToast(msg + ' ' + it.fact[lang]);
      speak(msg + ' ' + it.fact[lang]);
      index++; wrongTries = 0;
      renderDots();
      setTimeout(function () {
        busy = false;
        if (index >= queue.length) showFinish();
        else renderItem(true);
      }, reducedMotion ? 900 : 1900);
    } else {
      wrongTries++;
      boop();
      var wrongBin = bins[binType];
      wrongBin.classList.remove('shake'); void wrongBin.offsetWidth; wrongBin.classList.add('shake');
      itemEl.classList.add('snap');
      itemEl.style.transform = '';
      showToast(T().wrong);
      speak(T().wrong);
      if (wrongTries >= 1) bins[it.type].classList.add('pulse');
    }
  }

  function showFinish() {
    finished = true;
    itemEl.style.display = 'none';
    finishEl.hidden = false;
    $('finishText').textContent = T().finish;
    $('btnAgain').textContent = T().again;
    showToast('');
    fanfare();
    starBurst();
    speak(T().finish);
    renderDots();
  }

  function restart() {
    queue = shuffle(ITEMS);
    index = 0; wrongTries = 0; busy = false; finished = false;
    finishEl.hidden = true;
    itemEl.style.display = '';
    clearPulse();
    showToast('');
    renderItem(true);
  }

  /* ---------- ketuk tong ---------- */
  bins.organic.addEventListener('click', function () { sort('organic'); });
  bins.inorganic.addEventListener('click', function () { sort('inorganic'); });
  $('btnAgain').addEventListener('click', restart);

  /* ---------- geser sampah (Pointer Events) ---------- */
  var drag = null;
  itemEl.addEventListener('pointerdown', function (e) {
    if (busy || finished) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    itemEl.setPointerCapture(e.pointerId);
    itemEl.classList.remove('fly', 'snap', 'pop');
  });
  itemEl.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    itemEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.05)';
    ['organic', 'inorganic'].forEach(function (k) {
      var r = bins[k].getBoundingClientRect();
      bins[k].classList.toggle('hot',
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom);
    });
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var wasDrag = drag.moved;
    drag = null;
    bins.organic.classList.remove('hot');
    bins.inorganic.classList.remove('hot');
    if (!wasDrag) {
      /* ketukan pada sampah: ucapkan namanya */
      itemEl.classList.add('snap');
      itemEl.style.transform = '';
      if (current()) speak(current().name[lang]);
      return;
    }
    var hit = null;
    ['organic', 'inorganic'].forEach(function (k) {
      var r = bins[k].getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) hit = k;
    });
    if (hit) sort(hit);
    else {
      itemEl.classList.add('snap');
      itemEl.style.transform = '';
    }
  }
  itemEl.addEventListener('pointerup', endDrag);
  itemEl.addEventListener('pointercancel', endDrag);

  /* ---------- bahasa & tema ---------- */
  function applyLang() {
    var t = T();
    document.documentElement.lang = lang;
    document.title = t.title + ' · Little Lab';
    $('title').textContent = t.title;
    $('subtitle').textContent = t.subtitle;
    $('prompt').textContent = t.prompt;
    $('organicName').textContent = t.organic;
    $('organicSub').textContent = t.organicSub;
    $('inorganicName').textContent = t.inorganic;
    $('inorganicSub').textContent = t.inorganicSub;
    $('hint').textContent = t.hint;
    $('parentTitle').textContent = t.parentTitle;
    $('parentText').textContent = t.parentText;
    $('btnTheme').setAttribute('aria-label', theme === 'dark' ? t.themeToLight : t.themeToDark);
    var lbs = document.querySelectorAll('#langSwitch .lang-btn');
    for (var i = 0; i < lbs.length; i++) {
      var on = lbs[i].getAttribute('data-lang') === lang;
      lbs[i].classList.toggle('on', on);
      lbs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (finished) {
      $('finishText').textContent = t.finish;
      $('btnAgain').textContent = t.again;
    } else if (current()) {
      itemName.textContent = current().name[lang];
      itemSub.textContent = current().name[other()];
      itemEl.setAttribute('aria-label', current().name[lang]);
    }
  }
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    $('btnTheme').setAttribute('aria-label', theme === 'dark' ? T().themeToLight : T().themeToDark);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#05081a' : '#f7f3ea');
  }

  $('btnTheme').addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('littlelab.theme', theme); } catch (e) {}
    applyTheme();
  });
  document.getElementById('langSwitch').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (!b) return;
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
    applyLang();
  });

  queue = shuffle(ITEMS);
  applyTheme();
  applyLang();
  renderItem(true);
})();
