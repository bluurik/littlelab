/* Fase Bulan — Little Lab
   8 fase Bulan untuk balita: bulan besar yang bisa diketuk/digeser,
   nama + cara baca + fakta ID/EN, speaker, dan fase kira-kira malam ini.
   Tanpa library, tanpa akun, tanpa iklan. Dibuat untuk Besta. */
(function () {
  'use strict';

  /* f = posisi dalam siklus (0 = bulan baru, 0.5 = purnama).
     day = kira-kira hari ke-berapa sejak bulan baru. */
  var PHASES = [
    {
      f: 0, day: 0,
      name: { id: 'Bulan Baru', en: 'New Moon' },
      pron: { en: 'nyoo moon', id: 'BOO-lahn BAH-roo' },
      fact: {
        id: 'Bulan sedang bersembunyi. Sisi yang kena cahaya Matahari menghadap menjauhi kita, jadi Bulan hampir tidak terlihat.',
        en: 'The Moon is hiding. Its sunny side faces away from us, so we can hardly see it.'
      }
    },
    {
      f: 0.125, day: 4,
      name: { id: 'Sabit Muda', en: 'Waxing Crescent' },
      pron: { en: 'wak-sing kres-ent', id: 'SAH-bit MOO-dah' },
      fact: {
        id: 'Seberkas cahaya mulai muncul di sisi kanan Bulan, bentuknya seperti sabit kecil. Cahayanya bertambah tiap malam.',
        en: 'A sliver of light appears on the right side of the Moon, like a tiny crescent. It grows a little every night.'
      }
    },
    {
      f: 0.25, day: 7,
      name: { id: 'Paruh Pertama', en: 'First Quarter' },
      pron: { en: 'ferst kwor-ter', id: 'PAH-rooh per-TAH-mah' },
      fact: {
        id: 'Separuh Bulan terlihat terang. Namanya paruh pertama karena Bulan sudah menempuh seperempat perjalanan mengelilingi Bumi.',
        en: 'Half of the Moon looks bright. It is called the first quarter because the Moon has travelled a quarter of its way around Earth.'
      }
    },
    {
      f: 0.375, day: 11,
      name: { id: 'Cembung Muda', en: 'Waxing Gibbous' },
      pron: { en: 'wak-sing gib-es', id: 'chem-BOONG MOO-dah' },
      fact: {
        id: 'Cahayanya hampir penuh, tinggal sedikit lagi. Bulan makin bulat dan makin terang menuju purnama.',
        en: 'The light is almost full now. The Moon grows rounder and brighter on its way to full.'
      }
    },
    {
      f: 0.5, day: 15,
      name: { id: 'Bulan Purnama', en: 'Full Moon' },
      pron: { en: 'ful moon', id: 'BOO-lahn poor-NAH-mah' },
      fact: {
        id: 'Seluruh wajah Bulan terang seperti bola lampu besar di langit. Ini fase paling terang.',
        en: 'The whole face of the Moon is bright, like a big lamp in the sky. This is the brightest phase.'
      }
    },
    {
      f: 0.625, day: 18,
      name: { id: 'Cembung Tua', en: 'Waning Gibbous' },
      pron: { en: 'way-ning gib-es', id: 'chem-BOONG TOO-ah' },
      fact: {
        id: 'Cahayanya mulai berkurang dari sisi kanan. Bulan perlahan mengecil lagi.',
        en: 'The light starts shrinking from the right side. The Moon slowly gets smaller again.'
      }
    },
    {
      f: 0.75, day: 22,
      name: { id: 'Paruh Terakhir', en: 'Last Quarter' },
      pron: { en: 'last kwor-ter', id: 'PAH-rooh te-RAH-khir' },
      fact: {
        id: 'Separuh Bulan terang lagi, tapi sekarang sisi kirinya. Bulan sudah menempuh tiga perempat perjalanan.',
        en: 'Half of the Moon is bright again, but now it is the left side. The Moon has travelled three quarters of its way.'
      }
    },
    {
      f: 0.875, day: 26,
      name: { id: 'Sabit Tua', en: 'Waning Crescent' },
      pron: { en: 'way-ning kres-ent', id: 'SAH-bit TOO-ah' },
      fact: {
        id: 'Tinggal sabit tipis di sisi kiri. Sebentar lagi Bulan bersembunyi lagi dan siklusnya mulai dari awal.',
        en: 'Only a thin crescent is left on the left side. Soon the Moon hides again and the cycle starts over.'
      }
    }
  ];

  var UI = {
    id: {
      brand: 'Fase Bulan',
      langLabel: 'Bahasa',
      skyLabel: 'Langit malam',
      moonLabel: 'Ketuk Bulan untuk mendengar nama fase',
      minisLabel: 'Pilih fase Bulan',
      lead: 'Lihat Bulan berubah bentuk, malam demi malam.',
      explain: 'Sebenarnya Bulan tidak berubah bentuk. Cahaya Matahari menyinari Bulan, dan dari Bumi kita melihat bagian terangnya bergeser. Satu putaran penuh kira-kira 29 hari.',
      hint: 'Geser Bulan atau ketuk panah untuk berganti fase',
      tonightBtn: 'Bulan malam ini',
      play: 'Putar', pause: 'Jeda',
      playLabel: 'Putar animasi fase', pauseLabel: 'Jeda animasi fase',
      tonight: function (name) { return 'Malam ini kira-kira: ' + name; },
      day: function (d) { return d === 0 ? 'Awal siklus' : 'Kira-kira hari ke-' + d; },
      lit: function (p) { return p + '% terang'; },
      say: function (name) { return 'Dengarkan ' + name; },
      prev: 'Fase sebelumnya', next: 'Fase berikutnya',
      themeLight: 'Ganti ke mode terang', themeDark: 'Ganti ke mode gelap',
      calTitle: 'Kalender Bulan Ini',
      calPrev: 'Bulan sebelumnya', calNext: 'Bulan berikutnya',
      calGridLabel: 'Kalender fase Bulan',
      calNote: 'Kira-kira — fase sebenarnya bisa beda sedikit.',
      calTonight: 'Malam ini',
      calInfo: function (d, name, pct) { return 'Tanggal ' + d + ': ' + name + ' · ' + pct + '% terang'; },
      weekdays: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
      months: ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],
      creditLead: 'Dibuat untuk',
      title: 'Fase Bulan · Little Lab',
      metaDesc: 'Fase Bulan — lihat Bulan berubah bentuk dari malam ke malam: bulan baru, sabit, paruh, cembung, sampai purnama. Nama Indonesia/English, suara pengucapan, mode terang/gelap. Tanpa iklan dan tanpa akun. Dibuat untuk Besta.'
    },
    en: {
      brand: 'Moon Phases',
      langLabel: 'Language',
      skyLabel: 'Night sky',
      moonLabel: 'Tap the Moon to hear its phase name',
      minisLabel: 'Choose a Moon phase',
      lead: 'Watch the Moon change shape, night after night.',
      explain: 'The Moon does not really change shape. Sunlight shines on the Moon, and from Earth we see its bright part shift. One full cycle takes about 29 days.',
      hint: 'Swipe the Moon or tap the arrows to change phase',
      tonightBtn: "Tonight's Moon",
      play: 'Play', pause: 'Pause',
      playLabel: 'Play the phase animation', pauseLabel: 'Pause the phase animation',
      tonight: function (name) { return 'Tonight it is about: ' + name; },
      day: function (d) { return d === 0 ? 'Start of the cycle' : 'About day ' + d; },
      lit: function (p) { return p + '% lit'; },
      say: function (name) { return 'Listen to ' + name; },
      prev: 'Previous phase', next: 'Next phase',
      themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode',
      calTitle: "This Month's Moon",
      calPrev: 'Previous month', calNext: 'Next month',
      calGridLabel: 'Moon phase calendar',
      calNote: 'Approximate — the real phase may differ slightly.',
      calTonight: 'Tonight',
      calInfo: function (d, name, pct) { return 'Day ' + d + ': ' + name + ' · ' + pct + '% lit'; },
      weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
      creditLead: 'Made for',
      title: 'Moon Phases · Little Lab',
      metaDesc: 'Moon Phases — watch the Moon change shape night after night: new moon, crescent, quarter, gibbous, and full moon. Indonesian/English names, pronunciation, light/dark mode. No ads and no account. Made for Besta.'
    }
  };

  var lang = document.documentElement.lang === 'id' ? 'id' : 'en';
  var idx = 4;
  var tonightIdx = null;
  /* animasi berjalan sendiri: posisi siklus kontinu fCur (0..1),
     satu putaran penuh +-18 detik, mulai dari purnama */
  var fCur = 0.5;
  var playing = false;
  var rafId = null;
  var lastTs = null;
  var CYCLE_MS = 18000;

  var $ = function (id) { return document.getElementById(id); };
  var moonLit = $('moonLit'), moonLitClip = $('moonLitClip'),
      pName = $('pName'), pEn = $('pEn'), pPron = $('pPron'),
      pFact = $('pFact'), pCount = $('pCount'), chipDay = $('chipDay'), chipLit = $('chipLit'),
      minis = $('minis'), tonightEl = $('tonight');
  var miniBtns = [];

  /* Jalur bagian Bulan yang terang untuk posisi siklus f (0..1).
     Lingkaran pusat (cx,cy) jari-jari r; garis pemisah terang-gelap
     (terminator) adalah elips dengan rx = r*|cos(2πf)|. */
  function litPath(f, cx, cy, r) {
    var k = Math.cos(2 * Math.PI * f);
    var rx = Math.max(0.01, r * Math.abs(k));
    var top = cx + ' ' + (cy - r), bot = cx + ' ' + (cy + r);
    if (f < 0.5) { /* membesar: terang di kanan */
      return 'M' + top + ' A' + r + ' ' + r + ' 0 0 1 ' + bot +
             ' A' + rx + ' ' + r + ' 0 0 ' + (k > 0 ? 0 : 1) + ' ' + top + ' Z';
    }
    /* mengecil: terang di kiri */
    return 'M' + top + ' A' + r + ' ' + r + ' 0 0 0 ' + bot +
           ' A' + rx + ' ' + r + ' 0 0 ' + (k > 0 ? 1 : 0) + ' ' + top + ' Z';
  }

  function litPercent(f) {
    return Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100);
  }

  /* Fase kira-kira hari ini: siklus sinodis 29,53 hari dari bulan baru
     acuan 6 Jan 2000 18:14 UTC. Perkiraan, bukan efemeris presisi. */
  function tonightPhase() {
    var synodic = 29.530588853;
    var ref = Date.UTC(2000, 0, 6, 18, 14);
    var age = ((Date.now() - ref) / 86400000) % synodic;
    if (age < 0) age += synodic;
    return Math.round(age / synodic * 8) % 8;
  }


  /* Posisi siklus (0..1) untuk suatu tanggal, perkiraan sinodis yang sama */
  function phaseFrac(date) {
    var synodic = 29.530588853;
    var ref = Date.UTC(2000, 0, 6, 18, 14);
    var age = ((date.getTime() - ref) / 86400000) % synodic;
    if (age < 0) age += synodic;
    return age / synodic;
  }

  var calNow = new Date();
  var calY = calNow.getFullYear(), calM = calNow.getMonth();
  var calSel = null; /* tanggal terpilih {y,m,d} */

  function renderCal() {
    var ui = UI[lang];
    $('calTitle').textContent = ui.calTitle;
    $('calMonth').textContent = ui.months[calM] + ' ' + calY;
    $('calPrev').setAttribute('aria-label', ui.calPrev);
    $('calNext').setAttribute('aria-label', ui.calNext);
    $('calGrid').setAttribute('aria-label', ui.calGridLabel);
    $('calNote').textContent = ui.calNote;
    var today = new Date();
    var first = new Date(calY, calM, 1);
    var lead = (first.getDay() + 6) % 7; /* Senin = kolom pertama */
    var days = new Date(calY, calM + 1, 0).getDate();
    var html = ui.weekdays.map(function (w) {
      return '<span class="cal-wd" aria-hidden="true">' + w + '</span>';
    }).join('');
    for (var i = 0; i < lead; i++) html += '<span class="cal-empty"></span>';
    for (var d = 1; d <= days; d++) {
      /* fase malam tanggal itu: pukul 20.00 waktu setempat */
      var f = phaseFrac(new Date(calY, calM, d, 20, 0));
      var pIdx = Math.round(f * 8) % 8;
      var isToday = calY === today.getFullYear() && calM === today.getMonth() && d === today.getDate();
      var isSel = calSel && calSel.y === calY && calSel.m === calM && calSel.d === d;
      html += '<button type="button" class="cal-day' + (isToday ? ' today' : '') + (isSel ? ' sel' : '') +
        '" data-d="' + d + '" aria-label="' + d + ' ' + ui.months[calM] + ': ' + PHASES[pIdx].name[lang] +
        (isToday ? ' (' + ui.calTonight + ')' : '') + '">' +
        '<svg viewBox="0 0 60 60" aria-hidden="true">' +
        '<circle cx="30" cy="30" r="24" fill="#232a4a" />' +
        '<path d="' + litPath(f, 30, 30, 24) + '" fill="#ffd479" />' +
        '<circle cx="30" cy="30" r="24" fill="none" stroke="#ffd479" stroke-width="1.6" opacity="0.5" /></svg>' +
        '<span class="cal-num">' + d + '</span>' +
        (isToday ? '<span class="cal-tonight">' + ui.calTonight + '</span>' : '') +
        '</button>';
    }
    $('calGrid').innerHTML = html;
    if (calSel && calSel.y === calY && calSel.m === calM) {
      var sf = phaseFrac(new Date(calY, calM, calSel.d, 20, 0));
      $('calInfo').textContent = ui.calInfo(calSel.d, PHASES[Math.round(sf * 8) % 8].name[lang], litPercent(sf));
    } else {
      $('calInfo').textContent = '';
    }
  }

  function speak(text, l) {
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = l === 'en' ? 'en-US' : 'id-ID';
      u.rate = 0.85;
      var voices = window.speechSynthesis.getVoices();
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(u.lang.toLowerCase().slice(0, 2)) === 0) {
          u.voice = voices[i]; break;
        }
      }
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* suara tidak tersedia: diam saja */ }
  }

  function burst() {
    var b = $('burst');
    b.innerHTML = '';
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('span');
      var a = (i / 10) * Math.PI * 2;
      s.style.setProperty('--dx', Math.cos(a) * 120 + 'px');
      s.style.setProperty('--dy', Math.sin(a) * 120 + 'px');
      b.appendChild(s);
    }
    b.classList.remove('go');
    void b.offsetWidth;
    b.classList.add('go');
  }

  function buildMinis() {
    minis.innerHTML = '';
    miniBtns = PHASES.map(function (p, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini';
      btn.setAttribute('aria-label', p.name[lang]);
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML =
        '<svg viewBox="0 0 60 60" aria-hidden="true">' +
        '<circle cx="30" cy="30" r="24" fill="#232a4a" />' +
        '<path d="' + litPath(p.f, 30, 30, 24) + '" fill="#ffd479" />' +
        '<circle cx="30" cy="30" r="24" fill="none" stroke="#ffd479" stroke-width="1.6" opacity="0.5" />' +
        '</svg>';
      btn.addEventListener('click', function () { go(i); });
      minis.appendChild(btn);
      return btn;
    });
  }

  /* Tombol mini dibuat sekali supaya fokus keyboard tidak hilang
     setiap fase berganti; render berikutnya hanya memperbarui status. */
  function renderMinis() {
    if (miniBtns.length !== PHASES.length) buildMinis();
    miniBtns.forEach(function (btn, i) {
      var on = i === idx;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', PHASES[i].name[lang]);
    });
  }

  function render() {
    var p = PHASES[idx], ui = UI[lang];
    var other = lang === 'id' ? 'en' : 'id';
    var path = litPath(fCur, 150, 150, 104);
    moonLit.setAttribute('d', path);
    moonLitClip.setAttribute('d', path);
    pName.textContent = p.name[lang];
    pEn.textContent = '(' + p.name[other] + ')';
    pPron.textContent = lang === 'id' ? '“' + p.pron.en + '”' : '“' + p.pron.id + '”';
    pFact.textContent = p.fact[lang];
    pCount.textContent = (idx + 1) + ' / 8';
    chipDay.textContent = ui.day(Math.round(fCur * 29.53) % 30);
    chipLit.textContent = ui.lit(litPercent(fCur));
    $('btnSay').setAttribute('aria-label', ui.say(p.name[lang]));
    $('btnSay').title = ui.say(p.name[lang]);
    $('btnPrev').setAttribute('aria-label', ui.prev);
    $('btnNext').setAttribute('aria-label', ui.next);
    if (tonightIdx !== null && idx === tonightIdx) {
      tonightEl.textContent = ui.tonight(PHASES[tonightIdx].name[lang]);
      tonightEl.hidden = false;
    } else {
      tonightEl.hidden = true;
    }
    renderMinis();
  }

  function applyLang() {
    var ui = UI[lang];
    document.documentElement.lang = lang;
    document.title = ui.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', ui.metaDesc);
    $('brandText').textContent = ui.brand;
    $('langSwitch').setAttribute('aria-label', ui.langLabel);
    document.querySelector('.sky').setAttribute('aria-label', ui.skyLabel);
    $('moonBtn').setAttribute('aria-label', ui.moonLabel);
    $('moonBtn').title = ui.moonLabel;
    $('minis').setAttribute('aria-label', ui.minisLabel);
    var appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) appleTitle.setAttribute('content', ui.brand);
    $('lead').textContent = ui.lead;
    $('explain').textContent = ui.explain;
    $('hintline').textContent = ui.hint;
    $('tonightBtnText').textContent = ui.tonightBtn;
    updatePlayBtn();
    $('creditLead').textContent = ui.creditLead;
    var btns = document.querySelectorAll('.lang-btn');
    btns.forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateThemeLabel();
    renderCal();
    render();
  }

  function updateThemeLabel() {
    var dark = document.documentElement.dataset.theme !== 'light';
    var label = dark ? UI[lang].themeLight : UI[lang].themeDark;
    $('btnTheme').setAttribute('aria-label', label);
    $('btnTheme').title = label;
  }

  function go(i) {
    stopPlay();
    idx = ((i % 8) + 8) % 8;
    fCur = PHASES[idx].f;
    render();
  }

  var ICO_PAUSE = '<rect x="6" y="4" width="4" height="16" rx="1.2" /><rect x="14" y="4" width="4" height="16" rx="1.2" />';
  var ICO_PLAY = '<path d="M7 4.5v15l13-7.5Z" />';

  function updatePlayBtn() {
    var ui = UI[lang];
    $('playIco').innerHTML = playing ? ICO_PAUSE : ICO_PLAY;
    $('playText').textContent = playing ? ui.pause : ui.play;
    $('btnPlay').setAttribute('aria-label', playing ? ui.pauseLabel : ui.playLabel);
  }

  function frame(ts) {
    if (!playing) return;
    if (lastTs !== null) {
      /* batasi delta supaya animasi tidak melompat setelah tab lama tidak aktif */
      var delta = ts - lastTs;
      if (delta < 0) delta = 0;
      if (delta > 100) delta = 100;
      fCur = (fCur + delta / CYCLE_MS) % 1;
      var nearest = Math.round(fCur * 8) % 8;
      var path = litPath(fCur, 150, 150, 104);
      moonLit.setAttribute('d', path);
      moonLitClip.setAttribute('d', path);
      chipDay.textContent = UI[lang].day(Math.round(fCur * 29.53) % 30);
      chipLit.textContent = UI[lang].lit(litPercent(fCur));
      if (nearest !== idx) { idx = nearest; render(); }
    }
    lastTs = ts;
    rafId = requestAnimationFrame(frame);
  }

  function startPlay() {
    if (playing) return;
    playing = true;
    lastTs = null;
    updatePlayBtn();
    rafId = requestAnimationFrame(frame);
  }

  function stopPlay() {
    if (!playing) { updatePlayBtn(); return; }
    playing = false;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    updatePlayBtn();
  }

  $('btnPrev').addEventListener('click', function () { go(idx - 1); });
  $('btnNext').addEventListener('click', function () { go(idx + 1); });
  $('btnSay').addEventListener('click', function () { speak(PHASES[idx].name[lang], lang); });
  $('moonBtn').addEventListener('click', function () {
    burst();
    speak(PHASES[idx].name[lang], lang);
  });
  $('btnTonight').addEventListener('click', function () {
    tonightIdx = tonightPhase();
    go(tonightIdx);
    burst();
  });
  $('btnPlay').addEventListener('click', function () {
    if (playing) stopPlay(); else startPlay();
  });

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang;
      try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
      applyLang();
    });
  });

  $('btnTheme').addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('littlelab.theme', next); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'light' ? '#f7f3ea' : '#05081a');
    updateThemeLabel();
  });


  $('calPrev').addEventListener('click', function () {
    calM--; if (calM < 0) { calM = 11; calY--; }
    renderCal();
  });
  $('calNext').addEventListener('click', function () {
    calM++; if (calM > 11) { calM = 0; calY++; }
    renderCal();
  });
  $('calGrid').addEventListener('click', function (e) {
    var b = e.target.closest('.cal-day');
    if (!b) return;
    calSel = { y: calY, m: calM, d: Number(b.getAttribute('data-d')) };
    renderCal();
    var f = phaseFrac(new Date(calY, calM, calSel.d, 20, 0));
    speak(PHASES[Math.round(f * 8) % 8].name[lang], lang);
  });

  /* geser + keyboard */
  var startX = null;
  var sky = document.querySelector('.sky');
  sky.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  sky.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 42) go(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') go(idx + 1);
    if (e.key === 'ArrowLeft') go(idx - 1);
  });

  /* mulai dari purnama, lalu berjalan sendiri mengecil ke sabit
     dan berputar terus; diam bila pengguna memilih reduced-motion */
  idx = 4;
  fCur = 0.5;
  applyLang();
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (!reduceMotion) startPlay(); else updatePlayBtn();
})();
