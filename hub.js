/* ============================================================
   Little Lab — halaman depan
   Tema Dark / Light dan bahasa Indonesia / English.
   Tersimpan di localStorage: 'littlelab.theme', 'littlelab.lang'.
   Tanpa library, tanpa akun.
   ============================================================ */
'use strict';

(function () {
  const TEXT = {
    id: {
      docTitle: 'Little Lab · sains kecil untuk anak',
      metaDesc: 'Little Lab — kumpulan simulasi sains sederhana untuk anak. Dibuat untuk Besta.',
      appsLabel: 'Daftar aplikasi',
      eyebrow: 'Rumah kecil untuk rasa ingin tahu',
      tagline: 'Laboratorium kecil untuk rasa ingin tahu yang besar.',
      meta: 'Simulasi sains sederhana untuk balita',
      tagsLabel: 'Keunggulan Little Lab',
      tagOffline: 'Tanpa akun',
      tagNoAds: 'Tanpa iklan',
      tagFree: 'Gratis dimainkan',
      exploreKicker: 'Pilih petualangan',
      exploreTitle: 'Ayo jelajahi',
      exploreDesc: 'Satu ketukan, satu pertanyaan baru. Semua bisa dimainkan bersama.',
      solarTitle: 'Tata Surya',
      solarSmall: 'Solar System',
      solarAlt: 'Matahari',
      solarDesc: 'Ketuk planet, lihat foto aslinya, dan dengar namanya. Bisa diputar dan di-zoom.',
      solarMeta: 'Foto asli · suara ID/EN',
      hewanTitle: 'Mengenal Hewan',
      hewanSmall: 'Animals',
      hewanAlt: 'Singa',
      hewanDesc: 'Ketuk hewan untuk melihat foto aslinya, nama Indonesia–Inggris, dan fakta singkat.',
      hewanMeta: 'Foto asli · fakta singkat',
      moonTitle: 'Fase Bulan',
      moonSmall: 'Moon Phases',
      moonDesc: 'Lihat Bulan berubah bentuk dari malam ke malam.',
      moonMeta: 'Sedang disiapkan',
      open: 'Buka →',
      soon: 'Segera',
      wonderKicker: 'Pertanyaan kecil hari ini',
      wonderNext: 'Tanya lagi',
      parentsKicker: 'Untuk orang tua',
      parentsTitle: 'Tenang, semuanya sudah disiapkan.',
      parentsDesc: 'Tidak ada akun, iklan, atau skor. Baca panduan singkat, cek privasi, atau dukung Little Lab lewat halaman di bawah.',
      parentsNavLabel: 'Halaman untuk orang tua',
      guideTitle: 'Panduan Orang Tua',
      guideSmall: 'Cara main & ide bertanya',
      termsTitle: 'Ketentuan',
      termsSmall: 'Aturan pemakaian',
      privacyTitle: 'Privasi',
      privacySmall: 'Aman & tanpa iklan',
      donateTitle: 'Donasi',
      donateSmall: 'Dukung Little Lab',
      littleTitle: 'Meiword Little',
      littleSmall: 'Flashcard Inggris usia 3–6 tahun',
      spellTitle: 'Meiword Spell',
      spellSmall: 'Game susun kata bahasa Inggris',
      madeLead: 'Dibuat untuk',
      hintline: 'Untuk balita yang suka bertanya “kenapa?”',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      langLabel: 'Bahasa',
    },
    en: {
      docTitle: 'Little Lab · little science for kids',
      metaDesc: 'Little Lab — simple science simulations for kids. Made for Besta.',
      appsLabel: 'App list',
      eyebrow: 'A little home for big curiosity',
      tagline: 'A little lab for big curiosity.',
      meta: 'Simple science simulations for little ones',
      tagsLabel: 'Why Little Lab',
      tagOffline: 'No account',
      tagNoAds: 'No ads',
      tagFree: 'Free to play',
      exploreKicker: 'Pick an adventure',
      exploreTitle: 'Let’s explore',
      exploreDesc: 'One tap, one new question. Everything is made to play together.',
      solarTitle: 'Solar System',
      solarSmall: 'Tata Surya',
      solarAlt: 'Sun',
      solarDesc: 'Tap a planet, see its real photo, and hear its name. Spin it and zoom in.',
      solarMeta: 'Real photos · ID/EN sound',
      hewanTitle: 'Animals',
      hewanSmall: 'Mengenal Hewan',
      hewanAlt: 'Lion',
      hewanDesc: 'Tap an animal to see its real photo, Indonesian and English names, and a short fact.',
      hewanMeta: 'Real photos · short facts',
      moonTitle: 'Moon Phases',
      moonSmall: 'Fase Bulan',
      moonDesc: 'Watch the Moon change shape night after night.',
      moonMeta: 'Coming soon',
      open: 'Open →',
      soon: 'Soon',
      wonderKicker: 'A little question for today',
      wonderNext: 'Another one',
      parentsKicker: 'For grown-ups',
      parentsTitle: 'Everything is ready. Take a breath.',
      parentsDesc: 'No accounts, ads, or scores. Read the short guide, check privacy, or support Little Lab on the pages below.',
      parentsNavLabel: 'Pages for grown-ups',
      guideTitle: 'Parent Guide',
      guideSmall: 'How to play & what to ask',
      termsTitle: 'Terms',
      termsSmall: 'Fair use',
      privacyTitle: 'Privacy',
      privacySmall: 'Safe & ad-free',
      donateTitle: 'Donate',
      donateSmall: 'Support Little Lab',
      littleTitle: 'Meiword Little',
      littleSmall: 'English flashcards for ages 3–6',
      spellTitle: 'Meiword Spell',
      spellSmall: 'English word-building game',
      madeLead: 'Made for',
      hintline: 'For little ones who love asking “why?”',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
    },
  };

  /* Pertanyaan pemantik untuk dibacakan orang tua. Tidak ada jawaban
     benar/salah — tujuannya mengajak anak mengamati dan bercerita. */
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
  const metaDesc = document.querySelector('meta[name="description"]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const btnTheme = document.getElementById('btnTheme');
  const langSwitch = document.getElementById('langSwitch');
  const langBtns = Array.from(langSwitch.querySelectorAll('.lang-btn'));
  const wonderQ = document.getElementById('wonderQ');
  const btnWonder = document.getElementById('btnWonder');
  let wonderIndex = 0;
  const i18nEls = Array.from(document.querySelectorAll('[data-i18n]'));
  const i18nAria = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  const i18nAlt = Array.from(document.querySelectorAll('[data-i18n-alt]'));

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
  };

  let lang = store.get('littlelab.lang') === 'en' ? 'en' : 'id';
  let theme = store.get('littlelab.theme') === 'light' ? 'light' : 'dark';

  const T = () => TEXT[lang];

  function applyTheme() {
    root.dataset.theme = theme;
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#05081a');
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
    document.title = t.docTitle;
    if (metaDesc) metaDesc.setAttribute('content', t.metaDesc);

    for (const el of i18nEls) el.textContent = t[el.dataset.i18n];
    for (const el of i18nAria) el.setAttribute('aria-label', t[el.dataset.i18nAria]);
    for (const el of i18nAlt) el.alt = t[el.dataset.i18nAlt];

    if (wonderQ) wonderQ.textContent = QUESTIONS[lang][wonderIndex % QUESTIONS[lang].length];
    if (btnWonder) btnWonder.setAttribute('aria-label', lang === 'en' ? 'Show another question' : 'Tampilkan pertanyaan lain');

    langSwitch.setAttribute('aria-label', t.langLabel);
    for (const b of langBtns) {
      const on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }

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
    wonderQ.textContent = QUESTIONS[lang][wonderIndex];
    btnWonder.classList.remove('spin');
    void btnWonder.offsetWidth;
    btnWonder.classList.add('spin');
  });

  applyLang();
})();
