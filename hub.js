/* ============================================================
   Little Lab — halaman depan
   Tema Dark / Light dan bahasa Indonesia / English.
   Tersimpan di localStorage: 'littlelab.theme', 'littlelab.lang'.
   Tanpa library, jalan offline.
   ============================================================ */
'use strict';

(function () {
  const TEXT = {
    id: {
      docTitle: 'Little Lab · sains kecil untuk anak',
      metaDesc: 'Little Lab — kumpulan simulasi sains sederhana untuk anak. Dibuat untuk Besta.',
      appsLabel: 'Daftar aplikasi',
      tagline: 'Laboratorium kecil untuk rasa ingin tahu yang besar.',
      meta: 'Simulasi sains sederhana untuk balita · jalan tanpa internet',
      solarTitle: 'Tata Surya',
      solarSmall: 'Solar System',
      solarAlt: 'Matahari',
      solarDesc: 'Ketuk planet, lihat foto aslinya, dan dengar namanya. Bisa diputar dan di-zoom.',
      hewanTitle: 'Mengenal Hewan',
      hewanSmall: 'Animals',
      hewanAlt: 'Singa',
      hewanDesc: 'Ketuk hewan untuk melihat foto aslinya, nama Indonesia–Inggris, dan fakta singkat.',
      moonTitle: 'Fase Bulan',
      moonSmall: 'Moon Phases',
      moonDesc: 'Lihat Bulan berubah bentuk dari malam ke malam.',
      open: 'Buka →',
      soon: 'Segera',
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
      tagline: 'A little lab for big curiosity.',
      meta: 'Simple science simulations for little ones · works offline',
      solarTitle: 'Solar System',
      solarSmall: 'Tata Surya',
      solarAlt: 'Sun',
      solarDesc: 'Tap a planet, see its real photo, and hear its name. Spin it and zoom in.',
      hewanTitle: 'Animals',
      hewanSmall: 'Mengenal Hewan',
      hewanAlt: 'Lion',
      hewanDesc: 'Tap an animal to see its real photo, Indonesian and English names, and a short fact.',
      moonTitle: 'Moon Phases',
      moonSmall: 'Fase Bulan',
      moonDesc: 'Watch the Moon change shape night after night.',
      open: 'Open →',
      soon: 'Soon',
      madeLead: 'Made for',
      hintline: 'For little ones who love asking “why?”',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
    },
  };

  const root = document.documentElement;
  const metaDesc = document.querySelector('meta[name="description"]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const btnTheme = document.getElementById('btnTheme');
  const langSwitch = document.getElementById('langSwitch');
  const langBtns = Array.from(langSwitch.querySelectorAll('.lang-btn'));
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

  applyLang();
})();
