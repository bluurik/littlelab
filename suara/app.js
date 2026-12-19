/* Suara Apa Itu? · Little Lab
   Game mendengar: putar suara misteri (rekaman asli hewan &
   kendaraan dari CDN), tebak gambarnya dari 3 pilihan.
   Tanpa skor, semua percobaan dirayakan. */
(function () {
  'use strict';

  /* Ilustrasi kendaraan SVG digambar tangan, gaya sama dengan app lain */
  var VEHICLE_ART = {
    mobil: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M14 62c0-8 5-13 13-14l8-14c2-4 6-6 11-6h24c5 0 9 2 12 6l9 14c8 1 15 6 15 14v6H14Z" fill="#ff6b6b"/>' +
      '<path d="M38 47l6-12h16v12ZM64 47V35h7c3 0 5 1 7 4l5 8Z" fill="#bfe9ff"/>' +
      '<rect x="10" y="62" width="100" height="10" rx="5" fill="#e14b4b"/>' +
      '<circle cx="34" cy="74" r="10" fill="#2b3654"/><circle cx="34" cy="74" r="4.5" fill="#cdd9f2" stroke="none"/>' +
      '<circle cx="86" cy="74" r="10" fill="#2b3654"/><circle cx="86" cy="74" r="4.5" fill="#cdd9f2" stroke="none"/>' +
      '<circle cx="102" cy="56" r="3.4" fill="#ffe9a8" stroke="none"/><path d="M52 56h10" stroke="#ffffff" stroke-width="3.4"/></g></svg>',
    motor: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="28" cy="70" r="14" fill="none" stroke-width="5"/><circle cx="92" cy="70" r="14" fill="none" stroke-width="5"/>' +
      '<circle cx="28" cy="70" r="3.6" fill="#2b3654" stroke="none"/><circle cx="92" cy="70" r="3.6" fill="#2b3654" stroke="none"/>' +
      '<path d="M28 70 48 44h18l14 12M48 44l14 26M80 56l12 14M84 34l8 22" fill="none" stroke-width="5"/>' +
      '<path d="M40 40h24l-4 9H44Z" fill="#4cc9f0"/>' +
      '<path d="M78 30h12M84 30l6 10" fill="none" stroke-width="4.4"/>' +
      '<circle cx="96" cy="46" r="5" fill="#ffe9a8"/>' +
      '<path d="M52 62h18l4 8H56Z" fill="#3a86ff"/></g></svg>',
    kereta: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="14" y="18" width="78" height="44" rx="9" fill="#3fae58"/>' +
      '<path d="M92 30h8l8 14v18H92Z" fill="#2f9e4f"/>' +
      '<rect x="22" y="27" width="15" height="15" rx="3" fill="#bfe9ff"/><rect x="43" y="27" width="15" height="15" rx="3" fill="#bfe9ff"/><rect x="64" y="27" width="15" height="15" rx="3" fill="#bfe9ff"/>' +
      '<path d="M14 50h94" stroke="#ffd94d" stroke-width="5"/>' +
      '<circle cx="30" cy="72" r="8" fill="#2b3654"/><circle cx="30" cy="72" r="3.4" fill="#cdd9f2" stroke="none"/>' +
      '<circle cx="62" cy="72" r="8" fill="#2b3654"/><circle cx="62" cy="72" r="3.4" fill="#cdd9f2" stroke="none"/>' +
      '<circle cx="94" cy="72" r="8" fill="#2b3654"/><circle cx="94" cy="72" r="3.4" fill="#cdd9f2" stroke="none"/>' +
      '<path d="M6 84h108" stroke="#8a5a2b" stroke-width="4"/><path d="M18 80v8M42 80v8M66 80v8M90 80v8" stroke="#8a5a2b" stroke-width="3.4"/></g></svg>',
    pesawat: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M8 54c22-4 44-6 66-6l30-3c6 0 9 3 8 7-1 5-7 8-15 8l-24 2-8 14h-9l4-13-34 2-6 9H12l4-12c-6 0-10-2-10-5 0-2 1-3 2-3Z" fill="#eaf1ff"/>' +
      '<path d="M14 50 8 30l10 2 10 16Z" fill="#ff6b6b"/>' +
      '<path d="M52 48l-8-16h10l10 15Z" fill="#4cc9f0"/>' +
      '<circle cx="66" cy="52" r="3.2" fill="#3a86ff" stroke="none"/><circle cx="78" cy="51" r="3.2" fill="#3a86ff" stroke="none"/><circle cx="90" cy="50" r="3.2" fill="#3a86ff" stroke="none"/><circle cx="101" cy="49" r="3.2" fill="#3a86ff" stroke="none"/>' +
      '<path d="M30 68c6 3 12 3 18 0M58 74c6 3 12 3 18 0" fill="none" stroke="#a9bde0" stroke-width="3.4"/></g></svg>',
    kapal: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M16 58h88l-10 20H30Z" fill="#ff6b6b"/>' +
      '<rect x="36" y="40" width="44" height="18" rx="3" fill="#eaf1ff"/>' +
      '<rect x="46" y="26" width="24" height="15" rx="3" fill="#ffd94d"/>' +
      '<rect x="74" y="22" width="10" height="20" fill="#2b3654"/><path d="M74 22h10v6H74Z" fill="#ff6b6b" stroke="none"/>' +
      '<circle cx="46" cy="49" r="3.4" fill="#3a86ff" stroke="none"/><circle cx="60" cy="49" r="3.4" fill="#3a86ff" stroke="none"/><circle cx="72" cy="49" r="3.4" fill="#3a86ff" stroke="none"/>' +
      '<path d="M8 84c7-5 14-5 21 0s14 5 21 0 14-5 21 0 14 5 21 0 13-5 20-1" fill="none" stroke="#4cc9f0" stroke-width="4"/></g></svg>',
    sepeda: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="30" cy="68" r="16" fill="none" stroke-width="4.4"/><circle cx="90" cy="68" r="16" fill="none" stroke-width="4.4"/>' +
      '<circle cx="30" cy="68" r="3.4" fill="#2b3654" stroke="none"/><circle cx="90" cy="68" r="3.4" fill="#2b3654" stroke="none"/>' +
      '<path d="M30 68 52 40h26l12 28M52 40l8 28M78 40 60 68" fill="none" stroke="#e14b4b" stroke-width="5"/>' +
      '<path d="M44 34h16M82 32c4 0 7 2 8 6" fill="none" stroke-width="4.4"/>' +
      '<circle cx="60" cy="68" r="6" fill="#ffd94d"/></g></svg>',
    ambulans: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="10" y="26" width="62" height="40" rx="7" fill="#ffffff"/>' +
      '<path d="M72 40h16l14 14v12H72Z" fill="#ffffff"/>' +
      '<path d="M78 45h9l8 9H78Z" fill="#bfe9ff"/>' +
      '<path d="M36 34v18M27 43h18" stroke="#e14b4b" stroke-width="7"/>' +
      '<path d="M10 58h92" stroke="#e14b4b" stroke-width="5"/>' +
      '<rect x="30" y="17" width="16" height="9" rx="4" fill="#ff6b6b"/>' +
      '<circle cx="32" cy="70" r="10" fill="#2b3654"/><circle cx="32" cy="70" r="4.5" fill="#cdd9f2" stroke="none"/>' +
      '<circle cx="86" cy="70" r="10" fill="#2b3654"/><circle cx="86" cy="70" r="4.5" fill="#cdd9f2" stroke="none"/></g></svg>',
    truk: '<svg viewBox="0 0 120 92" aria-hidden="true"><g stroke="#2b3654" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="8" y="20" width="58" height="44" rx="5" fill="#ffd94d"/>' +
      '<path d="M66 38h18l14 14v12H66Z" fill="#f5b81e"/>' +
      '<path d="M72 43h11l8 9H72Z" fill="#bfe9ff"/>' +
      '<path d="M18 32h38M18 44h38" stroke="#e8a13c" stroke-width="4"/>' +
      '<circle cx="28" cy="70" r="10" fill="#2b3654"/><circle cx="28" cy="70" r="4.5" fill="#cdd9f2" stroke="none"/>' +
      '<circle cx="84" cy="70" r="10" fill="#2b3654"/><circle cx="84" cy="70" r="4.5" fill="#cdd9f2" stroke="none"/></g></svg>'
  };

  var ANIMALS = [
    ['anjing', 'Anjing', 'Dog'], ['ayam', 'Ayam', 'Chicken'], ['babi', 'Babi', 'Pig'],
    ['bebek', 'Bebek', 'Duck'], ['burung-hantu', 'Burung Hantu', 'Owl'], ['domba', 'Domba', 'Sheep'],
    ['gajah', 'Gajah', 'Elephant'], ['jangkrik', 'Jangkrik', 'Cricket'], ['kambing', 'Kambing', 'Goat'],
    ['katak', 'Katak', 'Frog'], ['kucing', 'Kucing', 'Cat'], ['kuda', 'Kuda', 'Horse'],
    ['kuda-nil', 'Kuda Nil', 'Hippo'], ['lebah', 'Lebah', 'Bee'], ['monyet', 'Monyet', 'Monkey'],
    ['sapi', 'Sapi', 'Cow'], ['serigala', 'Serigala', 'Wolf'], ['singa', 'Singa', 'Lion']
  ].map(function (a) {
    return { id: a[0], cat: 'animal', name: { id: a[1], en: a[2] },
      sound: 'https://cdn.littlelab.my.id/hewan/suara/' + a[0] + '.mp3',
      photo: 'https://cdn.littlelab.my.id/hewan/img/' + a[0] + '.jpg' };
  });

  var VEHICLES = [
    ['mobil', 'Mobil', 'Car'], ['motor', 'Motor', 'Motorcycle'], ['kereta', 'Kereta', 'Train'],
    ['pesawat', 'Pesawat', 'Airplane'], ['kapal', 'Kapal', 'Ship'], ['sepeda', 'Sepeda', 'Bicycle'],
    ['ambulans', 'Ambulans', 'Ambulance'], ['truk', 'Truk', 'Truck']
  ].map(function (a) {
    return { id: a[0], cat: 'vehicle', name: { id: a[1], en: a[2] },
      sound: 'https://cdn.littlelab.my.id/kendaraan/suara/' + a[0] + '.mp3' };
  });

  var ALL = ANIMALS.concat(VEHICLES);
  var ROUNDS = 8;

  var UI = {
    id: {
      title: 'Suara Apa Itu?', subtitle: 'Dengarkan, lalu tebak gambarnya!',
      themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap', prompt: 'Suara apa itu?',
      listen: 'Dengar suaranya', again: 'Dengar lagi',
      hint: 'Ketuk gambar yang suaranya sama.',
      correct: function (name) { return 'Betul! Itu suara ' + name.toLowerCase() + '!'; },
      wrong: 'Hmm, coba dengar lagi ya.',
      next: 'Berikutnya', finish: 'Hebat! Telingamu hebat!', playAgain: 'Main Lagi',
      parentTitle: 'Untuk orang tua',
      parentText: 'Game mendengar ini melatih anak mengenali suara sebelum melihat gambarnya. Semua suaranya rekaman asli, hewan dan kendaraan. Ajak anak menebak dulu sebelum mengetuk, lalu sebutkan nama suara di sekitar rumah dan jalan: kucing mengeong, motor lewat, kereta jauh. Jaga volume tetap lembut, terutama untuk suara sirene dan klakson.'
    },
    en: {
      title: 'What Sound Is That?', subtitle: 'Listen, then guess the picture!',
      themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode', prompt: 'What sound is that?',
      listen: 'Hear the sound', again: 'Hear it again',
      hint: 'Tap the picture that makes that sound.',
      correct: function (name) { return 'That’s right! That’s a ' + name.toLowerCase() + '!'; },
      wrong: 'Hmm, listen again.',
      next: 'Next', finish: 'Great! What great ears!', playAgain: 'Play Again',
      parentTitle: 'For grown-ups',
      parentText: 'This listening game helps children recognize a sound before seeing its picture. Every sound is a real recording, animals and vehicles. Let your child guess before tapping, then name the sounds around the house and street: a cat meowing, a motorcycle passing, a faraway train. Keep the volume gentle, especially for sirens and horns.'
    }
  };

  var lang = 'en', theme = 'light';
  try {
    if (localStorage.getItem('littlelab.lang') === 'id') lang = 'id';
    if (localStorage.getItem('littlelab.theme') === 'dark') theme = 'dark';
  } catch (e) {}

  var $ = function (id) { return document.getElementById(id); };
  var btnListen = $('btnListen'), listenLabel = $('listenLabel');
  var choicesEl = $('choices'), toastEl = $('toast'), dotsEl = $('dots');
  var finishEl = $('finish'), burstEl = $('burst'), btnNext = $('btnNext');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var queue = [], index = 0, mystery = null, options = [];
  var solved = false, finished = false, lastId = null, audio = null;

  function T() { return UI[lang]; }
  function other() { return lang === 'id' ? 'en' : 'id'; }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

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

  function playSound() {
    if (!mystery) return;
    try {
      if (audio) { audio.pause(); audio.currentTime = 0; }
      audio = new Audio(mystery.sound);
      btnListen.classList.add('playing');
      audio.onended = function () { btnListen.classList.remove('playing'); };
      audio.onerror = function () { btnListen.classList.remove('playing'); };
      var p = audio.play();
      if (p && p.catch) p.catch(function () { btnListen.classList.remove('playing'); });
    } catch (e) { btnListen.classList.remove('playing'); }
  }

  function burst() {
    if (reducedMotion) return;
    burstEl.innerHTML = '';
    var star = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8Z"/></svg>';
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('span');
      s.innerHTML = star;
      var ang = (i / 10) * Math.PI * 2;
      var dist = 90 + Math.random() * 70;
      var svg = s.firstChild;
      svg.style.setProperty('--tx', Math.cos(ang) * dist + 'px');
      svg.style.setProperty('--ty', Math.sin(ang) * dist + 'px');
      svg.style.animationDelay = (Math.random() * 0.12) + 's';
      burstEl.appendChild(svg);
    }
    burstEl.classList.remove('go');
    void burstEl.offsetWidth;
    burstEl.classList.add('go');
  }

  function renderDots() {
    dotsEl.innerHTML = '';
    for (var i = 0; i < ROUNDS; i++) {
      var d = document.createElement('span');
      d.className = 'dot' + (i < index ? ' done' : i === index && !finished ? ' now' : '');
      dotsEl.appendChild(d);
    }
  }

  function pickOptions() {
    var same = ALL.filter(function (x) { return x.cat === mystery.cat && x.id !== mystery.id; });
    var diff = ALL.filter(function (x) { return x.cat !== mystery.cat; });
    var distractors;
    if (Math.random() < 0.3) {
      distractors = [shuffle(same)[0], shuffle(diff)[0]];
    } else {
      distractors = shuffle(same).slice(0, 2);
    }
    options = shuffle([mystery].concat(distractors));
  }

  function renderChoices() {
    choicesEl.innerHTML = '';
    options.forEach(function (opt) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      b.dataset.id = opt.id;
      var art = opt.cat === 'animal'
        ? '<span class="choice-art"><img src="' + opt.photo + '" alt="" loading="lazy" /></span>'
        : '<span class="choice-art">' + VEHICLE_ART[opt.id] + '</span>';
      b.innerHTML = art +
        '<span class="choice-name">' + opt.name[lang] + '</span>' +
        '<span class="choice-sub">' + opt.name[other()] + '</span>';
      b.setAttribute('aria-label', opt.name[lang]);
      b.addEventListener('click', function () { choose(opt, b); });
      choicesEl.appendChild(b);
    });
  }

  function setToast(text) {
    toastEl.textContent = text || '';
    toastEl.classList.toggle('show', !!text);
  }

  var played = false;
  function newRound() {
    solved = false;
    played = false;
    mystery = queue[index];
    pickOptions();
    renderDots();
    renderChoices();
    setToast('');
    btnNext.hidden = true;
    listenLabel.textContent = T().listen;
    btnListen.classList.remove('pop');
    void btnListen.offsetWidth;
    btnListen.classList.add('pop');
  }

  function choose(opt, btn) {
    if (finished) return;
    if (opt.id === mystery.id) {
      if (solved) { playSound(); return; }
      solved = true;
      btn.classList.remove('pulse');
      btn.classList.add('happy');
      var all = choicesEl.querySelectorAll('.choice');
      for (var i = 0; i < all.length; i++) {
        if (all[i] !== btn) all[i].classList.add('dim');
      }
      setToast(T().correct(mystery.name[lang]));
      burst();
      speak(mystery.name[lang]);
      setTimeout(playSound, 900);
      btnNext.hidden = false;
      btnNext.textContent = T().next;
    } else {
      if (solved) return;
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      setToast(T().wrong);
      speak(T().wrong);
      var correctBtn = choicesEl.querySelector('[data-id="' + mystery.id + '"]');
      if (correctBtn) correctBtn.classList.add('pulse');
      setTimeout(playSound, 700);
    }
  }

  function startGame() {
    var pool = shuffle(ALL);
    if (pool[0].id === lastId) pool.push(pool.shift());
    queue = pool.slice(0, ROUNDS);
    index = 0;
    finished = false;
    finishEl.hidden = true;
    btnListen.style.display = '';
    choicesEl.style.display = '';
    newRound();
  }

  function finishGame() {
    finished = true;
    lastId = mystery ? mystery.id : null;
    renderDots();
    btnListen.style.display = 'none';
    choicesEl.style.display = 'none';
    btnNext.hidden = true;
    setToast('');
    $('finishText').textContent = T().finish;
    $('btnAgain').textContent = T().playAgain;
    finishEl.hidden = false;
    burst();
    speak(T().finish);
  }

  btnListen.addEventListener('click', function () {
    played = true;
    playSound();
    if (!solved) listenLabel.textContent = T().again;
  });

  btnNext.addEventListener('click', function () {
    index++;
    if (index >= ROUNDS) finishGame();
    else newRound();
  });

  $('btnAgain').addEventListener('click', startGame);

  /* ---------- bahasa & tema ---------- */
  function applyLang() {
    var t = T();
    document.documentElement.lang = lang;
    document.title = t.title + ' · Little Lab';
    $('title').textContent = t.title;
    $('subtitle').textContent = t.subtitle;
    $('prompt').textContent = t.prompt;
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
      $('btnAgain').textContent = t.playAgain;
    } else if (mystery) {
      listenLabel.textContent = (solved || !played) ? t.listen : t.again;
      btnNext.textContent = t.next;
      if (solved) setToast(t.correct(mystery.name[lang]));
      renderChoices();
      if (solved) {
        var correctBtn = choicesEl.querySelector('[data-id="' + mystery.id + '"]');
        if (correctBtn) {
          correctBtn.classList.add('happy');
          var all = choicesEl.querySelectorAll('.choice');
          for (var j = 0; j < all.length; j++) {
            if (all[j] !== correctBtn) all[j].classList.add('dim');
          }
        }
      }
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

  applyTheme();
  startGame();
  applyLang();
})();
