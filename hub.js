/* ============================================================
   Little Lab · halaman depan
   Tema Dark / Light dan bahasa Indonesia / English.
   Tersimpan di localStorage: 'littlelab.theme', 'littlelab.lang'.
   Tanpa library, tanpa akun.
   ============================================================ */
'use strict';

(function () {
  const TEXT = {
    id: {
      docTitle: 'Little Lab · sains kecil untuk anak',
      metaDesc: 'Little Lab: kumpulan simulasi sains sederhana untuk anak. Dibuat untuk Besta.',
      appsLabel: 'Daftar aplikasi',
      tagline: 'Laboratorium kecil untuk rasa ingin tahu yang besar.',
      heroSupport: 'Gratis, tanpa iklan · Cara mendukung',
      supportCardTitle: 'Senang bermain di Little Lab?',
      supportCardText: 'Little Lab gratis, tanpa iklan, dan tanpa akun. Kalau bermanfaat, kamu bisa ikut mendukung lewat donasi atau membagikannya.',
      supportCardCta: 'Cara membantu',
      solarTitle: 'Tata Surya',
      solarAlt: 'Matahari',
      solarMeta: 'Foto asli · suara ID/EN',
      hewanTitle: 'Mengenal Hewan',
      hewanAlt: 'Singa',
      hewanMeta: 'Foto asli · fakta singkat',
      alfabetTitle: 'Alfabet',
      alfabetMeta: '26 huruf · suara',
      hijaiyahTitle: 'Huruf Hijaiyah',
      hijaiyahMeta: '28 huruf · suara',
      angkaTitle: 'Angka & Hitung',
      angkaMeta: 'Angka 1–10 · hitung bintang',
      matematikaTitle: 'Petualangan Matematika',
      matematikaMeta: 'Hitung · pasangan angka · tambah',
      bentukTitle: 'Bentuk di Sekitar Kita',
      bentukMeta: '8 bentuk · contoh sehari-hari',
      habitatTitle: 'Hewan & Rumahnya',
      habitatMeta: 'Hutan · laut · kutub',
      moonTitle: 'Fase Bulan',
      moonMeta: '8 fase · suara',
      warnaTitle: 'Campur Warna',
      warnaMeta: 'Eksperimen warna · suara',
      siangTitle: 'Siang & Malam',
      siangMeta: 'Bumi berputar · suara',
      tenggelamTitle: 'Tenggelam atau Mengapung',
      tenggelamMeta: 'Tebak & coba · 8 benda',
      cuacaTitle: 'Cuaca Hari Ini',
      cuacaMeta: '5 cuaca · suara',
      hujanTitle: 'Hujan dari Mana?',
      hujanMeta: 'Siklus air · 5 tahap',
      tanamTitle: 'Tanam & Tumbuh',
      tanamMeta: 'Siram sampai mekar',
      tubuhTitle: 'Bengkel Tubuhku',
      tubuhMeta: 'Perjalanan apel · detak jantung',
      sikatTitle: 'Timer Sikat Gigi',
      cetakTitle: 'Halaman Cetak',
      sampahTitle: 'Pilah Sampah',
      sampahMeta: 'Organik · anorganik',
      suaraTitle: 'Suara Apa Itu?',
      suaraMeta: 'Tebak bunyi hewan · kendaraan',
      monsterTitle: 'Pabrik Monster Ajaib',
      monsterMeta: 'Rakit monster · hidupkan · ajak main',
      buahSayurTitle: 'Mengenal Buah & Sayur',
      buahSayurMeta: 'Buah & sayur · nama ID/EN · fakta singkat',
      roketTitle: 'Petualangan Roket',
      roketMeta: 'Terbang ke planet · kumpulkan bintang',
      lautTitle: 'Menyelam Laut Dalam',
      lautMeta: 'Kapal selam · hewan laut dalam',
      cetakMeta: 'Kartu hewan · alfabet · angka',
      sikatMeta: '2 menit · panduan suara',
      wonderKicker: 'Pertanyaan kecil hari ini',
      wonderNext: 'Tanya lagi',
      menuLabel: 'Menu untuk orang tua',
      mascotLabel: 'Sapa maskot Little Lab',
      greeting: 'Halo! Ayo main!',
      tonight: 'Malam ini: ',
      parentsNavLabel: 'Halaman untuk orang tua',
      parentsZoneTitle: 'Zona Orang Tua',
      speakPrefix: 'Dengarkan ',
      guideTitle: 'Panduan Orang Tua',
      kerjasamaTitle: 'Kerja Sama Sekolah',
      termsTitle: 'Ketentuan',
      privacyTitle: 'Privasi',
      donateTitle: 'Donasi',
      feedbackTitle: 'Kirim Masukan',
      supportTitle: 'Dukung Kami',
      installTitle: 'Pasang App',
      installClose: 'Mengerti',
      installIos: ['Ketuk tombol Bagikan di Safari', 'Gulir lalu pilih Tambah ke Layar Utama', 'Ketuk Tambah, ikon Little Lab muncul di layar utama'],
      installAndroid: ['Ketuk menu titik tiga di Chrome', 'Pilih Pasang aplikasi atau Tambahkan ke layar utama', 'Ketuk Pasang, ikon Little Lab muncul di layar utama'],
      installDone: 'Little Lab sudah terpasang di perangkat ini.',
      meiwordConfirmTitle: 'Pindah ke Meiword?',
      meiwordConfirmText: 'Kamu akan meninggalkan Little Lab dan membuka {name} di meiword.id.',
      meiwordGo: 'Ya, pindah',
      meiwordStay: 'Tetap di Little Lab',
      littleTitle: 'Meiword Little',
      littleMeta: 'Flashcard Inggris · usia 3-6 · di meiword.id',
      spellTitle: 'Meiword Spell',
      spellMeta: 'Game susun kata Inggris · di meiword.id, sebagian topik perlu kode',
      madeLead: 'Dibuat untuk',
      hintline: 'Untuk balita yang suka bertanya “kenapa?”',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      langLabel: 'Bahasa',
      filterLabel: 'Filter kategori aplikasi',
      filterAll: 'Semua',
      filterScience: 'Alam & Sains',
      filterLearn: 'Huruf & Angka',
      filterPlay: 'Kebiasaan & Game',
    },
    en: {
      docTitle: 'Little Lab · little science for kids',
      metaDesc: 'Little Lab: simple science simulations for kids. Made for Besta.',
      appsLabel: 'App list',
      tagline: 'A little lab for big curiosity.',
      heroSupport: 'Free, no ads · How to support',
      supportCardTitle: 'Enjoying Little Lab?',
      supportCardText: 'Little Lab is free, ad-free, and needs no account. If it helps, you can support it by donating or sharing it.',
      supportCardCta: 'How to help',
      solarTitle: 'Solar System',
      solarAlt: 'Sun',
      solarMeta: 'Real photos · ID/EN sound',
      hewanTitle: 'Animals',
      hewanAlt: 'Lion',
      hewanMeta: 'Real photos · short facts',
      alfabetTitle: 'Alphabet',
      alfabetMeta: '26 letters · sound',
      hijaiyahTitle: 'Hijaiyah Letters',
      hijaiyahMeta: '28 letters · sound',
      angkaTitle: 'Numbers & Counting',
      angkaMeta: 'Numbers 1–10 · count stars',
      matematikaTitle: 'Math Adventure',
      matematikaMeta: 'Count · number pairs · add',
      bentukTitle: 'Shapes Around Us',
      bentukMeta: '8 shapes · everyday examples',
      habitatTitle: 'Animal Homes',
      habitatMeta: 'Forest · ocean · polar',
      moonTitle: 'Moon Phases',
      moonMeta: '8 phases · sound',
      warnaTitle: 'Color Mixing',
      warnaMeta: 'Color experiment · sound',
      siangTitle: 'Day & Night',
      siangMeta: 'Spinning Earth · sound',
      tenggelamTitle: 'Sink or Float',
      tenggelamMeta: 'Guess & try · 8 objects',
      cuacaTitle: "Today's Weather",
      cuacaMeta: '5 weathers · sound',
      hujanTitle: 'Where Does Rain Come From?',
      hujanMeta: 'Water cycle · 5 steps',
      tanamTitle: 'Plant & Grow',
      tanamMeta: 'Water it till it blooms',
      tubuhTitle: 'Inside My Body',
      tubuhMeta: 'Apple journey · heartbeat',
      sikatTitle: 'Toothbrushing Timer',
      cetakTitle: 'Printables',
      sampahTitle: 'Sort the Trash',
      sampahMeta: 'Organic · inorganic',
      suaraTitle: 'What Sound Is That?',
      suaraMeta: 'Guess animal · vehicle sounds',
      monsterTitle: 'Magic Monster Factory',
      monsterMeta: 'Build a monster · bring it to life · play',
      buahSayurTitle: 'Fruits & Vegetables',
      buahSayurMeta: 'Fruits & vegetables · ID/EN names · short facts',
      roketTitle: 'Rocket Adventure',
      roketMeta: 'Fly to planets · collect stars',
      lautTitle: 'Deep Sea Dive',
      lautMeta: 'Submarine · deep-sea animals',
      cetakMeta: 'Animal · alphabet · number cards',
      sikatMeta: '2 minutes · voice guide',
      wonderKicker: 'A little question for today',
      wonderNext: 'Another one',
      menuLabel: 'Menu for grown-ups',
      mascotLabel: 'Say hi to the Little Lab mascot',
      greeting: "Hi! Let's play!",
      tonight: 'Tonight: ',
      parentsNavLabel: 'Pages for grown-ups',
      parentsZoneTitle: 'Parents Zone',
      speakPrefix: 'Listen to ',
      guideTitle: 'Parent Guide',
      kerjasamaTitle: 'School Partnership',
      termsTitle: 'Terms',
      privacyTitle: 'Privacy',
      donateTitle: 'Donate',
      feedbackTitle: 'Send Feedback',
      supportTitle: 'Support Us',
      installTitle: 'Install App',
      installClose: 'Got it',
      installIos: ['Tap the Share button in Safari', 'Scroll and choose Add to Home Screen', 'Tap Add, the Little Lab icon appears on your home screen'],
      installAndroid: ['Tap the three-dot menu in Chrome', 'Choose Install app or Add to Home screen', 'Tap Install, the Little Lab icon appears on your home screen'],
      installDone: 'Little Lab is already installed on this device.',
      meiwordConfirmTitle: 'Go to Meiword?',
      meiwordConfirmText: 'You will leave Little Lab and open {name} on meiword.id.',
      meiwordGo: 'Yes, go',
      meiwordStay: 'Stay in Little Lab',
      littleTitle: 'Meiword Little',
      littleMeta: 'English flashcards · ages 3-6 · on meiword.id',
      spellTitle: 'Meiword Spell',
      spellMeta: 'English word-building game · on meiword.id, some topics need a code',
      madeLead: 'Made for',
      hintline: 'For little ones who love asking “why?”',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
      filterLabel: 'Filter app categories',
      filterAll: 'All',
      filterScience: 'Nature & Science',
      filterLearn: 'Letters & Numbers',
      filterPlay: 'Habits & Games',
    },
  };

  /* Pertanyaan pemantik untuk dibacakan orang tua. Tidak ada jawaban
     benar/salah, tujuannya mengajak anak mengamati dan bercerita. */
  const QUESTIONS = {
    id: [
      'Kenapa langit berwarna biru?',
      'Ke mana Matahari pergi saat malam?',
      'Kenapa Bulan ikut Bumi?',
      'Hewan mana yang tidur sambil berdiri?',
      'Kenapa singa punya surai?',
      'Dari mana datangnya hujan?',
      'Planet mana yang paling dingin?',
      'Kenapa bintang berkelip?',
    ],
    en: [
      'Why is the sky blue?',
      'Where does the Sun go at night?',
      'Why does the Moon follow Earth?',
      'Which animal sleeps standing up?',
      'Why does a lion have a mane?',
      'Where does rain come from?',
      'Which planet is the coldest?',
      'Why do stars twinkle?',
    ],
  };

  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const btnTheme = document.getElementById('btnTheme');
  const langSwitch = document.getElementById('langSwitch');
  const langBtns = Array.from(langSwitch.querySelectorAll('.lang-btn'));
  const wonderQ = document.getElementById('wonderQ');
  const btnWonder = document.getElementById('btnWonder');
  const btnMenu = document.getElementById('btnMenu');
  const menuPanel = document.getElementById('menuPanel');
  const loveBtn = document.querySelector('.love-btn');
  const btnMascot = document.getElementById('btnMascot');
  const tonightText = document.getElementById('tonightText');
  const tonightLit = document.getElementById('tonightLit');
  const cardSpeakBtns = Array.from(document.querySelectorAll('.card-speak'));
  const filterBar = document.getElementById('filterBar');
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const appCards = Array.from(document.querySelectorAll('.app-card'));

  const PHASE_NAMES = {
    id: ['Bulan Baru', 'Sabit Muda', 'Paruh Pertama', 'Cembung Muda', 'Bulan Purnama', 'Cembung Tua', 'Paruh Terakhir', 'Sabit Tua'],
    en: ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'],
  };

  /* fase kira-kira malam ini (siklus sinodis, sama seperti app bulan/) */
  function tonightF() {
    const synodic = 29.530588853;
    const ref = Date.UTC(2000, 0, 6, 18, 14);
    let age = ((Date.now() - ref) / 86400000) % synodic;
    if (age < 0) age += synodic;
    return age / synodic;
  }
  function litPath(f, cx, cy, r) {
    const k = Math.cos(2 * Math.PI * f);
    const rx = Math.max(0.01, r * Math.abs(k));
    const top = cx + ' ' + (cy - r), bot = cx + ' ' + (cy + r);
    if (f < 0.5) return 'M' + top + ' A' + r + ' ' + r + ' 0 0 1 ' + bot + ' A' + rx + ' ' + r + ' 0 0 ' + (k > 0 ? 0 : 1) + ' ' + top + ' Z';
    return 'M' + top + ' A' + r + ' ' + r + ' 0 0 0 ' + bot + ' A' + rx + ' ' + r + ' 0 0 ' + (k > 0 ? 1 : 0) + ' ' + top + ' Z';
  }
  function renderTonight() {
    const f = tonightF();
    const idx = Math.round(f * 8) % 8;
    /* ikon memakai fase kanonik yang sama dengan teks dan tombol app */
    if (tonightLit) tonightLit.setAttribute('d', litPath(idx / 8, 30, 30, 24));
    if (tonightText) tonightText.textContent = T().tonight + PHASE_NAMES[lang][idx];
  }
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
  };

  let wonderIndex = (() => {
    const len = QUESTIONS.id.length;
    const prev = parseInt(store.get('littlelab.wonderLast'), 10);
    let idx = Math.floor(Math.random() * len);
    if (!Number.isNaN(prev) && len > 1 && idx === prev) idx = (idx + 1) % len;
    store.set('littlelab.wonderLast', String(idx));
    return idx;
  })();
  const i18nEls = Array.from(document.querySelectorAll('[data-i18n]'));
  const i18nAria = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  const i18nAlt = Array.from(document.querySelectorAll('[data-i18n-alt]'));

  let lang = store.get('littlelab.lang') === 'id' ? 'id' : 'en';
  let theme = store.get('littlelab.theme') === 'dark' ? 'dark' : 'light';

  const T = () => TEXT[lang];

  function applyTheme() {
    root.dataset.theme = theme;
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#0d1238');
    const t = T();
    const toLight = theme === 'dark';
    const label = toLight ? t.themeToLight : t.themeToDark;
    // Ikon SVG diatur lewat CSS (html[data-theme]) supaya tidak terhapus.
    btnTheme.setAttribute('aria-label', label);
    btnTheme.title = label;
  }

  function applyLang() {
    const t = T();
    root.lang = lang;
    /* Judul dan deskripsi SEO dibiarkan apa adanya, tidak ditimpa versi pendek. */

    for (const el of i18nEls) el.textContent = t[el.dataset.i18n];
    for (const el of i18nAria) el.setAttribute('aria-label', t[el.dataset.i18nAria]);
    for (const el of i18nAlt) el.alt = t[el.dataset.i18nAlt];

    if (wonderQ) wonderQ.textContent = QUESTIONS[lang][wonderIndex % QUESTIONS[lang].length];
    if (btnWonder) btnWonder.setAttribute('aria-label', lang === 'en' ? 'Show another question' : 'Tampilkan pertanyaan lain');

    langSwitch.setAttribute('aria-label', t.langLabel);
    if (btnMenu) btnMenu.setAttribute('aria-label', t.menuLabel);
    if (loveBtn) { loveBtn.setAttribute('aria-label', t.supportTitle); loveBtn.title = t.supportTitle; }
    if (btnMascot) btnMascot.setAttribute('aria-label', t.mascotLabel);
    for (const btn of cardSpeakBtns) {
      const title = t[btn.dataset.speakKey] || '';
      btn.setAttribute('aria-label', t.speakPrefix + title);
    }
    renderTonight();
    for (const b of langBtns) {
      const on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    revealFilterPill(filterBtns.find((b) => b.classList.contains('on')));

    applyTheme();
  }

  btnTheme.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    store.set('littlelab.theme', theme);
    applyTheme();
  });

  for (const b of langBtns) {
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      store.set('littlelab.lang', lang);
      applyLang();
    });
  }

  btnWonder?.addEventListener('click', () => {
    wonderIndex = (wonderIndex + 1) % QUESTIONS[lang].length;
    store.set('littlelab.wonderLast', String(wonderIndex));
    wonderQ.textContent = QUESTIONS[lang][wonderIndex];
    btnWonder.classList.remove('spin');
    void btnWonder.offsetWidth;
    btnWonder.classList.add('spin');
  });

  function revealFilterPill(pill) {
    if (!pill || !filterBar || filterBar.scrollWidth <= filterBar.clientWidth + 1) return;
    const barRect = filterBar.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    if (pillRect.left >= barRect.left + 8 && pillRect.right <= barRect.right - 8) return;
    const pillStart = pillRect.left - barRect.left + filterBar.scrollLeft;
    const target = pillStart - (filterBar.clientWidth - pillRect.width) / 2;
    filterBar.scrollLeft = Math.max(0, Math.min(target, filterBar.scrollWidth - filterBar.clientWidth));
  }

  function applyFilter(cat) {
    for (const b of filterBtns) {
      const on = (b.dataset.filter || 'all') === cat;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    for (const card of appCards) {
      card.hidden = cat !== 'all' && card.dataset.cat !== cat;
    }
    revealFilterPill(filterBtns.find((b) => (b.dataset.filter || 'all') === cat));
  }
  for (const pill of filterBtns) {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter || 'all';
      applyFilter(cat);
      store.set('littlelab.filter', cat);
    });
  }
  const savedFilter = store.get('littlelab.filter');
  if (savedFilter && filterBtns.some((b) => b.dataset.filter === savedFilter)) {
    applyFilter(savedFilter);
  }

  function setMenu(open) {
    if (!menuPanel || !btnMenu) return;
    menuPanel.hidden = !open;
    btnMenu.setAttribute('aria-expanded', String(open));
  }
  btnMenu?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(menuPanel.hidden);
  });
  document.addEventListener('click', (e) => {
    if (menuPanel && !menuPanel.hidden && !menuPanel.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  function speakText(text, rate, pitch) {
    try {
      if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = rate;
      u.pitch = pitch;
      const voices = window.speechSynthesis.getVoices();
      for (const v of voices) {
        if (v.lang && v.lang.toLowerCase().indexOf(u.lang.slice(0, 2)) === 0) { u.voice = v; break; }
      }
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* suara tidak tersedia */ }
  }

  for (const btn of cardSpeakBtns) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const title = T()[btn.dataset.speakKey];
      if (!title) return;
      btn.classList.remove('speaking');
      void btn.offsetWidth;
      btn.classList.add('speaking');
      speakText(title, 0.92, 1.08);
    });
  }

  btnMascot?.addEventListener('click', () => {
    btnMascot.classList.remove('jump');
    void btnMascot.offsetWidth;
    btnMascot.classList.add('jump');
    const burst = document.getElementById('mascotBurst');
    if (burst) {
      burst.innerHTML = '';
      for (let i = 0; i < 10; i++) {
        const s = document.createElement('span');
        const a = (i / 10) * Math.PI * 2;
        s.style.setProperty('--dx', Math.cos(a) * 74 + 'px');
        s.style.setProperty('--dy', Math.sin(a) * 74 + 'px');
        burst.appendChild(s);
      }
      burst.classList.remove('go');
      void burst.offsetWidth;
      burst.classList.add('go');
    }
    /* suara sapaan: file Edge TTS di audio/ (generate dari Mac,
       lihat WORKING.md); fallback suara browser bila file belum ada */
    const greetingAudio = new Audio(lang === 'en' ? 'https://cdn.littlelab.my.id/audio/hi-lets-play.mp3' : 'https://cdn.littlelab.my.id/audio/halo-ayo-main.mp3');
    greetingAudio.play().catch(() => speakText(T().greeting, 0.9, 1.15));
  });

  applyLang();



  /* Konfirmasi sebelum pindah ke Meiword (tautan keluar). */
  var meiwordModal = document.getElementById('meiwordModal');
  var meiwordUrl = null;
  document.querySelectorAll('a.app.little, a.app.spell').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      meiwordUrl = a.href;
      var t = TEXT[lang] || TEXT.id;
      var name = a.querySelector('h2') ? a.querySelector('h2').textContent : 'Meiword';
      document.getElementById('meiwordText').textContent = t.meiwordConfirmText.replace('{name}', name);
      meiwordModal.hidden = false;
      document.getElementById('meiwordStay').focus();
    });
  });
  if (meiwordModal) {
    document.getElementById('meiwordGo').addEventListener('click', function () {
      meiwordModal.hidden = true;
      if (meiwordUrl) window.open(meiwordUrl, '_blank', 'noopener');
    });
    document.getElementById('meiwordStay').addEventListener('click', function () { meiwordModal.hidden = true; });
    meiwordModal.addEventListener('click', function (e) { if (e.target === meiwordModal) meiwordModal.hidden = true; });
  }

  /* Pasang App: Android pakai prompt bawaan, iPhone panduan manual. */
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
  });
  window.addEventListener('appinstalled', function () { deferredInstall = null; });
  var btnInstall = document.getElementById('btnInstall');
  var installModal = document.getElementById('installModal');
  var installSteps = document.getElementById('installSteps');
  function showInstallSteps() {
    var t = TEXT[lang] || TEXT.id;
    var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    installSteps.innerHTML = '';
    var items = standalone ? [t.installDone] : (isIos ? t.installIos : t.installAndroid);
    items.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      installSteps.appendChild(li);
    });
    installModal.hidden = false;
    document.getElementById('installClose').focus();
  }
  if (btnInstall) btnInstall.addEventListener('click', function () {
    if (deferredInstall) {
      deferredInstall.prompt();
      deferredInstall.userChoice.then(function () { deferredInstall = null; });
    } else {
      showInstallSteps();
    }
  });
  if (installModal) {
    document.getElementById('installClose').addEventListener('click', function () { installModal.hidden = true; });
    installModal.addEventListener('click', function (e) { if (e.target === installModal) installModal.hidden = true; });
  }

  if ((location.protocol === 'http:' || location.protocol === 'https:') && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
})();

// Tahun copyright otomatis
document.querySelectorAll('.copyright-year').forEach(function (e) {
  e.textContent = new Date().getFullYear();
});
