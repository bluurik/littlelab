/* ============================================================
   Little Lab · template app baru
   Dua bahasa, tema terang/gelap, suara, target 44px, dan
   reduced-motion. Ganti bagian "KEGIATAN" dengan isi app.
   ============================================================ */
'use strict';

(function () {
  const TEXT = {
    id: {
      docTitle: '{{TITLE_ID}} · Little Lab',
      metaDesc: '{{META_ID}}',
      brand: '{{TITLE_ID}}',
      h1: '{{TITLE_ID}} · {{TITLE_EN}}',
      lead: 'Contoh app baru yang siap diisi kegiatan.',
      kicker: 'Kegiatan contoh',
      activityTitle: 'Ketuk tombolnya',
      activityText: 'Setiap ketukan memunculkan satu hal kecil untuk diamati.',
      play: 'Coba',
      playAgain: 'Coba lagi',
      hint: 'Ganti isi kegiatan di app.js, lalu hapus teks contoh ini.',
      madeLead: 'Dibuat untuk',
      footerNote: 'Tanpa iklan, tanpa akun, tanpa skor.',
      soundOn: 'Matikan suara',
      soundOff: 'Nyalakan suara',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      langLabel: 'Bahasa',
      backLabel: 'Kembali ke Little Lab',
      speak: 'Dengarkan',
      speakPrefix: 'Dengarkan: ',
      messages: [
        'Satu bintang kecil muncul!',
        'Warnanya berubah lembut.',
        'Ada satu hal baru untuk dicari.',
        'Coba ketuk sekali lagi.',
      ],
    },
    en: {
      docTitle: '{{TITLE_EN}} · Little Lab',
      metaDesc: '{{META_EN}}',
      brand: '{{TITLE_EN}}',
      h1: '{{TITLE_ID}} · {{TITLE_EN}}',
      lead: 'A new app template ready for an activity.',
      kicker: 'Sample activity',
      activityTitle: 'Tap the button',
      activityText: 'Each tap reveals one little thing to notice.',
      play: 'Try it',
      playAgain: 'Try again',
      hint: 'Replace the sample activity in app.js, then remove this text.',
      madeLead: 'Made for',
      footerNote: 'No ads, no account, no score.',
      soundOn: 'Mute sound',
      soundOff: 'Turn sound on',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
      backLabel: 'Back to Little Lab',
      speak: 'Listen',
      speakPrefix: 'Listen: ',
      messages: [
        'A little star appears!',
        'The color changes softly.',
        'There is one new thing to find.',
        'Try tapping one more time.',
      ],
    },
  };

  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const metaDesc = document.querySelector('meta[name="description"]');
  const btnSound = document.getElementById('btnSound');
  const btnTheme = document.getElementById('btnTheme');
  const langSwitch = document.getElementById('langSwitch');
  const langBtns = Array.from(document.querySelectorAll('.lang-btn'));
  const btnPlay = document.getElementById('btnPlay');
  const btnSpeak = document.getElementById('btnSpeak');
  const activityText = document.getElementById('activityText');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (error) { /* private mode */ }
    },
  };

  let lang = store.get('littlelab.lang') === 'id' ? 'id' : 'en';
  let theme = store.get('littlelab.theme') === 'dark' ? 'dark' : 'light';
  let soundOn = store.get('littlelab.sound') !== 'off';
  let step = 0;

  function t() {
    return TEXT[lang];
  }

  function currentText() {
    if (step === 0) return t().activityText;
    return t().messages[(step - 1) % t().messages.length];
  }

  function applyTheme() {
    root.dataset.theme = theme;
    root.dataset.sound = soundOn ? 'on' : 'off';
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b1026' : '#f7f3ea');

    const themeLabel = theme === 'dark' ? t().themeToLight : t().themeToDark;
    btnTheme.setAttribute('aria-label', themeLabel);
    btnTheme.title = themeLabel;

    const soundLabel = soundOn ? t().soundOn : t().soundOff;
    btnSound.setAttribute('aria-pressed', String(soundOn));
    btnSound.setAttribute('aria-label', soundLabel);
    btnSound.title = soundLabel;
  }

  function renderStep() {
    const text = currentText();
    activityText.textContent = text;
    btnPlay.textContent = step === 0 ? t().play : t().playAgain;
    btnSpeak.setAttribute('aria-label', t().speakPrefix + text);
    btnSpeak.title = t().speakPrefix + text;
  }

  function applyLang(next) {
    lang = next === 'id' ? 'id' : 'en';
    root.lang = lang;
    root.dataset.lang = lang;
    store.set('littlelab.lang', lang);

    document.title = t().docTitle;
    if (metaDesc) metaDesc.setAttribute('content', t().metaDesc);

    for (const node of document.querySelectorAll('[data-i18n]')) {
      const key = node.dataset.i18n;
      if (key && Object.prototype.hasOwnProperty.call(t(), key)) {
        node.textContent = t()[key];
      }
    }
    for (const node of document.querySelectorAll('[data-i18n-aria]')) {
      const key = node.dataset.i18nAria;
      if (key && Object.prototype.hasOwnProperty.call(t(), key)) {
        node.setAttribute('aria-label', t()[key]);
      }
    }

    langSwitch.setAttribute('aria-label', t().langLabel);
    for (const button of langBtns) {
      const on = button.dataset.lang === lang;
      button.classList.toggle('on', on);
      button.setAttribute('aria-pressed', String(on));
    }

    applyTheme();
    renderStep();
  }

  function speak(text) {
    if (!soundOn || !text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'id' ? 'id-ID' : 'en-US';
      utterance.rate = 0.92;
      utterance.pitch = 1.05;
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith(lang));
      if (match) utterance.voice = match;
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      /* Suara opsional; app tetap berjalan tanpa audio. */
    }
  }

  btnPlay.addEventListener('click', function () {
    step += 1;
    renderStep();
    if (!reduceMotion) {
      activityText.classList.remove('pop');
      void activityText.offsetWidth;
      activityText.classList.add('pop');
    }
    speak(currentText());
  });

  btnSpeak.addEventListener('click', function () {
    speak(currentText());
  });

  btnSound.addEventListener('click', function () {
    soundOn = !soundOn;
    store.set('littlelab.sound', soundOn ? 'on' : 'off');
    if (!soundOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    applyTheme();
  });

  btnTheme.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    store.set('littlelab.theme', theme);
    applyTheme();
  });

  for (const button of langBtns) {
    button.addEventListener('click', function () {
      if (button.dataset.lang !== lang) applyLang(button.dataset.lang);
    });
  }

  applyLang(lang);
})();
