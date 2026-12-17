/* Timer Sikat Gigi — Little Lab
   Pendamping menyikat gigi balita: timer 30 detik / 1 menit / 2 menit,
   empat zona (atas, bawah, kiri, kanan) diumumkan suara + teks,
   sikat berpindah posisi mengikuti zona. Tanpa skor. */
(function () {
  'use strict';

  var STR = {
    id: {
      brand: 'Timer Sikat Gigi',
      lead: 'Sikat gigi dua menit: atas, bawah, kiri, kanan.',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      ready: 'Siap menyikat gigi?',
      paused: 'Jeda dulu, ya.',
      done: 'Hebat! Gigimu bersih dan berkilau!',
      zones: ['Sikat gigi atas!', 'Sekarang gigi bawah!', 'Sisi kiri!', 'Sisi kanan!'],
      start: 'Mulai',
      pause: 'Jeda',
      resume: 'Lanjut',
      again: 'Sikat Lagi',
      reset: 'Ulangi',
      duration: 'Durasi',
      remaining: 'Sisa waktu',
      parentTitle: 'Untuk orang tua',
      parentBody: 'Sikat gigi anak 2 kali sehari selama 2 menit, pagi setelah sarapan dan malam sebelum tidur. Untuk balita, pasta giginya cukup sebesar biji beras, dan tetap dampingi anak selama menyikat. Timer ini hanya pendamping supaya waktunya cukup dan suasananya menyenangkan — bukan pengganti pengawasan orang tua.',
      foot: 'Dibuat untuk Besta · © 2026 Little Lab'
    },
    en: {
      brand: 'Toothbrushing Timer',
      lead: 'Brush for two minutes: top, bottom, left, right.',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      ready: 'Ready to brush?',
      paused: 'Paused for a moment.',
      done: 'Great job! Your teeth are clean and sparkly!',
      zones: ['Brush the top teeth!', 'Now the bottom teeth!', 'Left side!', 'Right side!'],
      start: 'Start',
      pause: 'Pause',
      resume: 'Keep going',
      again: 'Brush Again',
      reset: 'Restart',
      duration: 'Time',
      remaining: 'Time left',
      parentTitle: 'For grown-ups',
      parentBody: 'Brush your child’s teeth twice a day for 2 minutes, in the morning after breakfast and at night before bed. For toddlers, a rice-grain amount of toothpaste is enough, and stay with your child while brushing. This timer is just a friendly companion to help the time pass — it does not replace a grown-up watching over.',
      foot: 'Made for Besta · © 2026 Little Lab'
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), ringFill = $('ringFill'), foam = $('foam'), burst = $('burst');
  var zoneText = $('zoneText'), countText = $('countText');
  var btnMain = $('btnMain'), mainLabel = $('mainLabel'), mainIcoPath = $('mainIcoPath');
  var btnReset = $('btnReset'), resetLabel = $('resetLabel');
  var durBtns = Array.prototype.slice.call(document.querySelectorAll('.dur-btn'));

  var CIRC = 2 * Math.PI * 158;
  ringFill.style.strokeDasharray = CIRC;
  ringFill.style.strokeDashoffset = CIRC;

  /* busa: lingkaran kecil di sekitar gigi, animasi CSS saat berjalan */
  /* busa berkumpul di zona yang sedang disikat */
  var FOAM_ZONES = [
    [[120, 158, 8], [150, 146, 6], [182, 160, 9], [214, 148, 7], [242, 160, 8], [166, 172, 6], [200, 174, 6], [134, 174, 5]],
    [[122, 238, 8], [152, 248, 6], [184, 236, 9], [214, 248, 7], [240, 238, 8], [168, 224, 6], [202, 222, 6], [138, 224, 5]],
    [[108, 158, 8], [96, 186, 7], [110, 214, 9], [98, 240, 7], [124, 172, 6], [126, 228, 6], [88, 204, 5], [118, 196, 5]],
    [[252, 158, 8], [264, 186, 7], [250, 214, 9], [262, 240, 7], [236, 172, 6], [234, 228, 6], [272, 204, 5], [242, 196, 5]]
  ];
  var foamCircles = [];
  FOAM_ZONES[0].forEach(function (f, i) {
    var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', f[0]); c.setAttribute('cy', f[1]); c.setAttribute('r', f[2]);
    c.style.animationDelay = (i * 0.17) + 's';
    foam.appendChild(c);
    foamCircles.push(c);
  });
  function moveFoam(idx) {
    FOAM_ZONES[idx].forEach(function (f, i) {
      foamCircles[i].setAttribute('cx', f[0]);
      foamCircles[i].setAttribute('cy', f[1]);
      foamCircles[i].setAttribute('r', f[2]);
    });
  }

  var lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  var duration = 120;          // detik
  var state = 'idle';          // idle | running | paused | done
  var remainingMs = duration * 1000;
  var endAt = 0;
  var timerId = null;
  var zoneIdx = -1;

  function t() { return STR[lang]; }

  function speak(text) {
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = 0.9;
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

  function fmt(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function render() {
    countText.textContent = fmt(remainingMs);
    var doneFrac = 1 - remainingMs / (duration * 1000);
    ringFill.style.strokeDashoffset = CIRC * (1 - Math.min(1, Math.max(0, doneFrac)));
  }

  function setMain(label, icon) {
    mainLabel.textContent = label;
    mainIcoPath.setAttribute('d', icon === 'pause' ? 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z' : 'M8 5.5v13l11-6.5Z');
  }

  function announceZone(idx) {
    zoneIdx = idx;
    stage.dataset.zone = idx;
    moveFoam(idx);
    zoneText.textContent = t().zones[idx];
    speak(t().zones[idx]);
  }

  function tick() {
    remainingMs = endAt - Date.now();
    if (remainingMs <= 0) {
      remainingMs = 0;
      render();
      finish();
      return;
    }
    var elapsed = duration * 1000 - remainingMs;
    var idx = Math.min(3, Math.floor(elapsed / (duration * 250)));
    if (idx !== zoneIdx) announceZone(idx);
    render();
  }

  function startTimer() {
    endAt = Date.now() + remainingMs;
    timerId = setInterval(tick, 100);
    tick();
  }

  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  function start() {
    state = 'running';
    stage.classList.remove('done');
    stage.classList.add('running');
    setMain(t().pause, 'pause');
    startTimer();
  }

  function pause() {
    state = 'paused';
    stopTimer();
    remainingMs = Math.max(0, endAt - Date.now());
    stage.classList.remove('running');
    setMain(t().resume, 'play');
    zoneText.textContent = t().paused;
    render();
  }

  function reset() {
    state = 'idle';
    stopTimer();
    remainingMs = duration * 1000;
    zoneIdx = -1;
    stage.classList.remove('running', 'done');
    stage.dataset.zone = 0;
    moveFoam(0);
    zoneText.textContent = t().ready;
    setMain(t().start, 'play');
    render();
  }

  function finish() {
    state = 'done';
    stopTimer();
    stage.classList.remove('running');
    stage.classList.add('done');
    zoneText.textContent = t().done;
    setMain(t().again, 'play');
    speak(t().done);
    burst.innerHTML = '';
    for (var i = 0; i < 16; i++) {
      var s = document.createElement('span');
      var a = (i / 16) * Math.PI * 2;
      var d = 90 + (i % 4) * 34;
      s.style.setProperty('--dx', Math.cos(a) * d + 'px');
      s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      burst.appendChild(s);
    }
    burst.classList.remove('go');
    void burst.offsetWidth;
    burst.classList.add('go');
  }

  btnMain.addEventListener('click', function () {
    if (state === 'running') pause();
    else if (state === 'done') { reset(); start(); }
    else start();
  });
  btnReset.addEventListener('click', reset);

  durBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      duration = parseInt(b.dataset.dur, 10);
      durBtns.forEach(function (x) {
        var on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      reset();
    });
  });

  /* tema */
  var btnTheme = $('btnTheme');
  function applyThemeLabel() {
    var light = document.documentElement.dataset.theme === 'light';
    var label = light ? t().themeToDark : t().themeToLight;
    btnTheme.setAttribute('aria-label', label);
    btnTheme.title = label;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', light ? '#f7f3ea' : '#05081a');
  }
  btnTheme.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('littlelab.theme', next); } catch (e) {}
    applyThemeLabel();
  });

  /* bahasa */
  function applyLang() {
    document.documentElement.lang = lang;
    $('brandText').textContent = t().brand;
    $('lead').textContent = t().lead;
    resetLabel.textContent = t().reset;
    $('durLabel').textContent = t().duration;
    countText.setAttribute('aria-label', t().remaining);
    $('parentTitle').textContent = t().parentTitle;
    $('parentBody').textContent = t().parentBody;
    $('foot').textContent = t().foot;
    document.title = t().brand + ' · Little Lab';
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (state === 'idle') { zoneText.textContent = t().ready; setMain(t().start, 'play'); }
    else if (state === 'paused') { zoneText.textContent = t().paused; setMain(t().resume, 'play'); }
    else if (state === 'done') { zoneText.textContent = t().done; setMain(t().again, 'play'); }
    else { zoneText.textContent = t().zones[Math.max(0, zoneIdx)]; setMain(t().pause, 'pause'); }
    applyThemeLabel();
  }
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang;
      try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
      applyLang();
    });
  });

  stage.dataset.zone = 0;
  applyLang();
  render();
})();
