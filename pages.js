/* ============================================================
   Little Lab — tema & bahasa untuk halaman informasi
   Panduan, ketentuan, privasi, donasi.
   Kunci penyimpanan sama dengan hub: littlelab.theme / littlelab.lang.
   ============================================================ */
'use strict';

(function () {
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const metaDesc = document.querySelector('meta[name="description"]');
  const btnTheme = document.getElementById('btnTheme');
  const langSwitch = document.getElementById('langSwitch');
  const langBtns = Array.from(document.querySelectorAll('.lang-btn'));
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
  };

  let lang = store.get('littlelab.lang') === 'id' ? 'id' : 'en';
  let theme = store.get('littlelab.theme') === 'dark' ? 'dark' : 'light';

  const UI = {
    id: {
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      langLabel: 'Bahasa',
      pageNav: 'Halaman lainnya',
    },
    en: {
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
      pageNav: 'Other pages',
    },
  };

  function applyTheme() {
    root.dataset.theme = theme;
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#05081a');
    const t = UI[lang];
    const toLight = theme === 'dark';
    const label = toLight ? t.themeToLight : t.themeToDark;
    btnTheme.setAttribute('aria-label', label);
    btnTheme.title = label;
  }

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'id';
    root.lang = lang;
    root.dataset.lang = lang;
    store.set('littlelab.lang', lang);

    const body = document.body;
    const title = body.dataset['title' + (lang === 'en' ? 'En' : 'Id')];
    if (title) document.title = title;
    const desc = body.dataset['desc' + (lang === 'en' ? 'En' : 'Id')];
    if (metaDesc && desc) metaDesc.setAttribute('content', desc);

    if (langSwitch) langSwitch.setAttribute('aria-label', UI[lang].langLabel);
    for (const b of langBtns) {
      const on = b.dataset.setLang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    const nav = document.querySelector('.page-nav');
    if (nav) nav.setAttribute('aria-label', UI[lang].pageNav);
    applyTheme();
  }

  btnTheme?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    store.set('littlelab.theme', theme);
    applyTheme();
  });

  for (const b of langBtns) {
    b.addEventListener('click', () => {
      if (b.dataset.setLang === lang) return;
      applyLang(b.dataset.setLang);
    });
  }

  applyLang(lang);
})();

// Tahun copyright otomatis
document.querySelectorAll('.copyright-year').forEach(function (e) {
  e.textContent = new Date().getFullYear();
});
