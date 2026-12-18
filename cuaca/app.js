/* Cuaca Hari Ini — Little Lab
   Ketuk tombol cuaca, langit berubah: cerah, berawan, hujan,
   badai petir (lucu, tidak menakutkan), pelangi. */
(function () {
  'use strict';

  var WEATHERS = [
    {
      id: 'cerah',
      sky: ['#3a86ff', '#bfe3ff'],
      name: { id: 'Cerah', en: 'Sunny' },
      pron: { id: 'che-rah', en: 'SUN-ee' },
      sentence: {
        id: 'Hari ini cerah! Matahari bersinar, ayo main di luar.',
        en: 'It is sunny today! The sun is shining, let us play outside.'
      },
      icon: '<circle cx="32" cy="32" r="13" fill="#ffd23f"/><g stroke="#ffb703" stroke-width="4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/></g><circle cx="27" cy="30" r="2" fill="#7a4d00"/><circle cx="37" cy="30" r="2" fill="#7a4d00"/><path d="M26 37q6 5 12 0" fill="none" stroke="#7a4d00" stroke-width="3" stroke-linecap="round"/>'
    },
    {
      id: 'berawan',
      sky: ['#7fa8c9', '#d7e6f2'],
      name: { id: 'Berawan', en: 'Cloudy' },
      pron: { id: 'ber-AH-wan', en: 'KLOW-dee' },
      sentence: {
        id: 'Langitnya berawan. Awan putih melayang pelan-pelan.',
        en: 'The sky is cloudy. White clouds are floating slowly.'
      },
      icon: '<g fill="#eaf2ff"><ellipse cx="32" cy="38" rx="20" ry="12"/><ellipse cx="22" cy="30" rx="13" ry="10"/><ellipse cx="42" cy="30" rx="14" ry="11"/></g><circle cx="27" cy="37" r="2" fill="#42506b"/><circle cx="37" cy="37" r="2" fill="#42506b"/><path d="M27 43q5 4 10 0" fill="none" stroke="#42506b" stroke-width="3" stroke-linecap="round"/>'
    },
    {
      id: 'hujan',
      sky: ['#5b7a99', '#a8c3d9'],
      name: { id: 'Hujan', en: 'Rainy' },
      pron: { id: 'HOO-jan', en: 'RAY-nee' },
      sentence: {
        id: 'Hujan turun! Airnya menyiram bunga dan pohon.',
        en: 'Rain is falling! The water helps the flowers and trees grow.'
      },
      icon: '<g fill="#8d99ae"><ellipse cx="32" cy="24" rx="20" ry="12"/><ellipse cx="22" cy="17" rx="12" ry="9"/><ellipse cx="42" cy="17" rx="13" ry="10"/></g><g stroke="#3a86ff" stroke-width="4" stroke-linecap="round"><path d="M20 42l-3 8M32 42l-3 8M44 42l-3 8"/></g>'
    },
    {
      id: 'badai',
      sky: ['#3d405b', '#6b7099'],
      name: { id: 'Badai Petir', en: 'Thunderstorm' },
      pron: { id: 'bah-DY peh-TEER', en: 'THUN-der-storm' },
      sentence: {
        id: 'Duar! Ada guntur. Kita di dalam rumah saja ya, aman dan hangat.',
        en: 'Boom! That is thunder. We stay inside the house, safe and warm.'
      },
      icon: '<g fill="#4a4e69"><ellipse cx="32" cy="22" rx="20" ry="12"/><ellipse cx="22" cy="15" rx="12" ry="9"/><ellipse cx="42" cy="15" rx="13" ry="10"/></g><path d="M36 32 26 48h7l-4 12 13-18h-8l6-10Z" fill="#ffd23f" stroke="#ffb703" stroke-width="2" stroke-linejoin="round"/>'
    },
    {
      id: 'pelangi',
      sky: ['#4f9be0', '#cdeffd'],
      name: { id: 'Pelangi', en: 'Rainbow' },
      pron: { id: 'peh-LAH-ngi', en: 'RAYN-boh' },
      sentence: {
        id: 'Hujan reda, pelangi muncul! Ada merah, kuning, hijau, dan biru.',
        en: 'The rain stopped and a rainbow appeared! Red, yellow, green, and blue.'
      },
      icon: '<g fill="none" stroke-linecap="round"><path d="M8 52a24 24 0 0 1 48 0" stroke="#e63946" stroke-width="6"/><path d="M15 52a17 17 0 0 1 34 0" stroke="#ffd23f" stroke-width="6"/><path d="M22 52a10 10 0 0 1 20 0" stroke="#3a86ff" stroke-width="6"/></g><g fill="#ffffff"><ellipse cx="10" cy="52" rx="9" ry="6"/><ellipse cx="54" cy="52" rx="9" ry="6"/></g>'
    }
  ];

  var UI = {
    id: {
      brand: 'Cuaca Hari Ini',
      lead: 'Ketuk cuaca, lihat langitnya berubah.',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      say: 'Dengarkan lagi',
      pick: 'Pilih cuaca',
      random: 'Cuaca Acak',
      duar: 'Duar!',
      parentTitle: 'Untuk orang tua',
      parentText: 'Ajak anak melihat langit sungguhan dari jendela atau teras, lalu cocokkan: cerah, berawan, atau hujan? Pelangi muncul saat hujan reda dan Matahari bersinar. Saat ada petir, tetaplah di dalam rumah dan jauhi pohon serta benda logam — guntur yang terdengar dari jauh aman dinikmati dari dalam.',
      creditLead: 'Dibuat untuk'
    },
    en: {
      brand: 'Today\'s Weather',
      lead: 'Tap a weather and watch the sky change.',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      say: 'Listen again',
      pick: 'Pick the weather',
      random: 'Random Weather',
      duar: 'Boom!',
      parentTitle: 'For grown-ups',
      parentText: 'Look at the real sky together from a window or porch, then match it: sunny, cloudy, or rainy? A rainbow appears when the rain stops and the sun shines. During a thunderstorm, stay inside the house and away from trees and metal objects — distant thunder is safe to enjoy from indoors.',
      creditLead: 'Made for'
    }
  };

  var lang = document.documentElement.lang === 'id' ? 'id' : 'en';
  var current = WEATHERS[0];
  var flashTimer = null;

  var scene = document.getElementById('scene');
  var skyTop = document.getElementById('skyTop');
  var skyBot = document.getElementById('skyBot');
  var wName = document.getElementById('wName');
  var wEn = document.getElementById('wEn');
  var wPron = document.getElementById('wPron');
  var wSentence = document.getElementById('wSentence');
  var duarText = document.getElementById('duarText');
  var btnsWrap = document.getElementById('weatherBtns');
  var btnTheme = document.getElementById('btnTheme');

  /* ---------- hujan: garis-garis jatuh ---------- */
  (function buildRain() {
    var layer = document.getElementById('rainLayer');
    var NS = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < 42; i++) {
      var line = document.createElementNS(NS, 'line');
      var x = 16 + (i * 37) % 372;
      var y = 96 + (i * 53) % 60;
      line.setAttribute('x1', x);
      line.setAttribute('y1', y);
      line.setAttribute('x2', x - 5);
      line.setAttribute('y2', y + 15);
      line.style.animationDelay = ((i * 0.17) % 0.75) + 's';
      layer.appendChild(line);
    }
  })();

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

  /* ---------- kilat sesekali (lucu, tanpa suara keras) ---------- */
  function stopFlash() {
    if (flashTimer) { clearTimeout(flashTimer); flashTimer = null; }
    scene.classList.remove('flash');
  }
  function scheduleFlash() {
    stopFlash();
    if (current.id !== 'badai') return;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    flashTimer = setTimeout(function () {
      scene.classList.add('flash');
      setTimeout(function () {
        scene.classList.remove('flash');
        scheduleFlash();
      }, reduced ? 1400 : 750);
    }, reduced ? 2600 : 1500 + Math.random() * 2200);
  }

  /* ---------- tombol cuaca ---------- */
  var buttons = {};
  WEATHERS.forEach(function (w) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'wbtn';
    b.dataset.id = w.id;
    b.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true">' + w.icon + '</svg><span></span>';
    b.addEventListener('click', function () { setWeather(w, true); });
    btnsWrap.appendChild(b);
    buttons[w.id] = b;
  });

  function setWeather(w, announce) {
    current = w;
    scene.dataset.weather = w.id;
    skyTop.setAttribute('stop-color', w.sky[0]);
    skyBot.setAttribute('stop-color', w.sky[1]);
    WEATHERS.forEach(function (x) {
      buttons[x.id].classList.toggle('on', x.id === w.id);
      buttons[x.id].setAttribute('aria-pressed', x.id === w.id ? 'true' : 'false');
    });
    renderText();
    scheduleFlash();
    if (announce) speak(w.sentence[lang]);
  }

  function renderText() {
    var t = UI[lang];
    var other = lang === 'en' ? 'id' : 'en';
    document.getElementById('brandText').textContent = t.brand;
    document.getElementById('lead').textContent = t.lead;
    document.title = t.brand + ' · Little Lab';
    wName.textContent = current.name[lang];
    wEn.textContent = '(' + current.name[other] + ')';
    wPron.textContent = current.pron[lang];
    wSentence.textContent = current.sentence[lang];
    duarText.textContent = t.duar;
    document.getElementById('btnSay').setAttribute('aria-label', t.say);
    document.getElementById('btnSay').title = t.say;
    btnsWrap.setAttribute('aria-label', t.pick);
    document.getElementById('randomText').textContent = t.random;
    document.getElementById('parentTitle').textContent = t.parentTitle;
    document.getElementById('parentText').textContent = t.parentText;
    document.getElementById('creditLead').textContent = t.creditLead;
    WEATHERS.forEach(function (w) {
      buttons[w.id].querySelector('span').textContent = w.name[lang];
      buttons[w.id].setAttribute('aria-label', w.name[lang]);
    });
    var isLight = document.documentElement.dataset.theme === 'light';
    var label = isLight ? t.themeToDark : t.themeToLight;
    btnTheme.setAttribute('aria-label', label);
    btnTheme.title = label;
  }

  document.getElementById('btnSay').addEventListener('click', function () {
    speak(current.sentence[lang]);
  });

  document.getElementById('btnRandom').addEventListener('click', function () {
    var pool = WEATHERS.filter(function (w) { return w.id !== current.id; });
    setWeather(pool[Math.floor(Math.random() * pool.length)], true);
  });

  /* ketuk adegan: dengar kalimatnya lagi */
  scene.addEventListener('click', function () {
    speak(current.sentence[lang]);
  });

  /* ---------- tema & bahasa ---------- */
  btnTheme.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('littlelab.theme', next); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'light' ? '#f7f3ea' : '#05081a');
    renderText();
  });

  var langBtns = document.querySelectorAll('.lang-btn');
  function syncLangBtns() {
    langBtns.forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang;
      document.documentElement.lang = lang;
      try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
      syncLangBtns();
      renderText();
    });
  });

  syncLangBtns();
  setWeather(WEATHERS[0], false);
})();
