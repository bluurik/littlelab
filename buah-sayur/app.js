/* ============================================================
   Mengenal Buah & Sayur · Little Lab
   foto asli CDN dengan ilustrasi SVG cadangan, dua kelompok (buah/sayur), detail dwibahasa,
   suara, tema, dan target sentuh 44px. Tanpa build/library.
   ============================================================ */
'use strict';

(function () {
  const ITEMS = [
    {
      key: 'apel', kind: 'fruit', art: 'art-apel',
      id: 'Apel', en: 'Apple',
      pron: { id: 'a-pel', en: 'AP-uhl' },
      fact: {
        id: 'Apel bisa berwarna merah, hijau, atau kuning.',
        en: 'Apples can be red, green, or yellow.',
      },
    },
    {
      key: 'pisang', kind: 'fruit', art: 'art-pisang',
      id: 'Pisang', en: 'Banana',
      pron: { id: 'pi-sang', en: 'buh-NAN-uh' },
      fact: {
        id: 'Pisang tumbuh bergerombol di tanaman pisang.',
        en: 'Bananas grow in bunches on a banana plant.',
      },
    },
    {
      key: 'jeruk', kind: 'fruit', art: 'art-jeruk',
      id: 'Jeruk', en: 'Orange',
      pron: { id: 'je-ruk', en: 'OR-inj' },
      fact: {
        id: 'Jeruk punya banyak kantong air kecil di dalamnya.',
        en: 'An orange has many tiny juice pockets inside.',
      },
    },
    {
      key: 'mangga', kind: 'fruit', art: 'art-mangga',
      id: 'Mangga', en: 'Mango',
      pron: { id: 'mang-ga', en: 'MANG-goh' },
      fact: {
        id: 'Mangga bisa berwarna hijau, kuning, atau oranye.',
        en: 'Mangoes can be green, yellow, or orange.',
      },
    },
    {
      key: 'semangka', kind: 'fruit', art: 'art-semangka',
      id: 'Semangka', en: 'Watermelon',
      pron: { id: 'se-mang-ka', en: 'WAW-ter-mel-un' },
      fact: {
        id: 'Semangka banyak airnya dan punya biji kecil.',
        en: 'Watermelon is full of water and has tiny seeds.',
      },
    },
    {
      key: 'stroberi', kind: 'fruit', art: 'art-stroberi',
      id: 'Stroberi', en: 'Strawberry',
      pron: { id: 'stro-be-ri', en: 'STRAW-beh-ree' },
      fact: {
        id: 'Biji stroberi tumbuh di bagian luar buahnya.',
        en: 'Strawberry seeds grow on the outside of the fruit.',
      },
    },
    {
      key: 'nanas', kind: 'fruit', art: 'art-nanas',
      id: 'Nanas', en: 'Pineapple',
      pron: { id: 'na-nas', en: 'PINE-ap-ul' },
      fact: {
        id: 'Nanas tumbuh dari tanaman berdaun tajam.',
        en: 'Pineapples grow on a plant with spiky leaves.',
      },
    },
    {
      key: 'anggur', kind: 'fruit', art: 'art-anggur',
      id: 'Anggur', en: 'Grapes',
      pron: { id: 'ang-gur', en: 'GRAYPS' },
      fact: {
        id: 'Anggur tumbuh bergerombol di tanaman merambat.',
        en: 'Grapes grow in bunches on a vine.',
      },
    },
    {
      key: 'pepaya', kind: 'fruit', art: 'art-pepaya',
      id: 'Pepaya', en: 'Papaya',
      pron: { id: 'pe-pa-ya', en: 'puh-PAH-yuh' },
      fact: {
        id: 'Pepaya punya biji hitam kecil di tengahnya.',
        en: 'Papaya has small black seeds in the middle.',
      },
    },
    {
      key: 'alpukat', kind: 'fruit', art: 'art-alpukat',
      id: 'Alpukat', en: 'Avocado',
      pron: { id: 'al-pu-kat', en: 'av-uh-KAH-doh' },
      fact: {
        id: 'Alpukat punya daging lembut dan satu biji besar.',
        en: 'An avocado has soft flesh and one big seed.',
      },
    },
    {
      key: 'wortel', kind: 'veg', art: 'art-wortel',
      id: 'Wortel', en: 'Carrot',
      pron: { id: 'wor-tel', en: 'KAR-ut' },
      fact: {
        id: 'Wortel tumbuh di bawah tanah.',
        en: 'Carrots grow under the ground.',
      },
    },
    {
      key: 'tomat', kind: 'veg', art: 'art-tomat',
      id: 'Tomat', en: 'Tomato',
      pron: { id: 'to-mat', en: 'tuh-MAY-toh' },
      fact: {
        id: 'Tomat berubah dari hijau menjadi merah saat matang.',
        en: 'Tomatoes turn from green to red as they ripen.',
      },
    },
    {
      key: 'kentang', kind: 'veg', art: 'art-kentang',
      id: 'Kentang', en: 'Potato',
      pron: { id: 'ken-tang', en: 'puh-TAY-toh' },
      fact: {
        id: 'Kentang tumbuh di bawah tanah.',
        en: 'Potatoes grow under the ground.',
      },
    },
    {
      key: 'brokoli', kind: 'veg', art: 'art-brokoli',
      id: 'Brokoli', en: 'Broccoli',
      pron: { id: 'bro-ko-li', en: 'BROK-uh-lee' },
      fact: {
        id: 'Brokoli punya kuntum hijau kecil yang bisa dimakan.',
        en: 'Broccoli has tiny green florets we can eat.',
      },
    },
    {
      key: 'bayam', kind: 'veg', art: 'art-bayam',
      id: 'Bayam', en: 'Spinach',
      pron: { id: 'ba-yam', en: 'SPIN-ich' },
      fact: {
        id: 'Daun bayam berwarna hijau dan cepat lunak saat dimasak.',
        en: 'Spinach leaves are green and soften quickly when cooked.',
      },
    },
    {
      key: 'jagung', kind: 'veg', art: 'art-jagung',
      id: 'Jagung', en: 'Corn',
      pron: { id: 'ja-gung', en: 'KORN' },
      fact: {
        id: 'Jagung punya biji kuning berbaris di tongkolnya.',
        en: 'Corn has rows of yellow kernels on a cob.',
      },
    },
    {
      key: 'labu', kind: 'veg', art: 'art-labu',
      id: 'Labu kuning', en: 'Pumpkin',
      pron: { id: 'la-bu ku-ning', en: 'PUMP-kin' },
      fact: {
        id: 'Labu kuning bisa tumbuh besar dan berat.',
        en: 'A pumpkin can grow big and heavy.',
      },
    },
    {
      key: 'timun', kind: 'veg', art: 'art-timun',
      id: 'Timun', en: 'Cucumber',
      pron: { id: 'ti-mun', en: 'KYOO-kum-ber' },
      fact: {
        id: 'Timun banyak airnya dan terasa segar.',
        en: 'Cucumbers are full of water and taste fresh.',
      },
    },
    {
      key: 'terong', kind: 'veg', art: 'art-terong',
      id: 'Terong', en: 'Eggplant',
      pron: { id: 'te-rong', en: 'EG-plant' },
      fact: {
        id: 'Terong bisa berwarna ungu, hijau, atau putih.',
        en: 'Eggplants can be purple, green, or white.',
      },
    },
    {
      key: 'kacang-panjang', kind: 'veg', art: 'art-kacang-panjang',
      id: 'Kacang panjang', en: 'Long beans',
      pron: { id: 'ka-cang pan-jang', en: 'LAWNG beenz' },
      fact: {
        id: 'Kacang panjang tumbuh menjuntai di tanaman merambat.',
        en: 'Long beans hang from climbing plants.',
      },
    },
  ];

  const TEXT = {
    id: {
      docTitle: 'Mengenal Buah & Sayur · Little Lab',
      metaDesc: 'Mengenal buah & sayur · gambar, nama Indonesia/English, cara baca, dan fakta singkat. Gratis, tanpa iklan, tanpa akun.',
      brand: 'Mengenal Buah & Sayur',
      h1: 'Mengenal Buah & Sayur · Fruits & Vegetables',
      lead: 'Ketuk buah atau sayur untuk melihat bentuk, nama, dan fakta kecilnya.',
      tabsLabel: 'Pilih buah atau sayur',
      tabFruit: 'Buah',
      tabVeg: 'Sayur',
      gridFruit: 'Daftar buah',
      gridVeg: 'Daftar sayur',
      parentTitle: 'Untuk orang tua',
      parentNote: 'Di dapur, kita biasa membagi makanan menjadi buah dan sayur. Secara botani, tomat adalah buah dan jagung adalah biji-bijian; app ini memakai kelompok dapur agar mudah untuk anak. Ajak anak menamai, mencium, dan mencoba rasa baru dengan aman.',
      listen: 'Dengar',
      close: 'Tutup',
      kindFruit: 'Buah',
      kindVeg: 'Sayur',
      otherPrefix: 'English: ',
      pronLead: 'Cara baca: ',
      factLead: 'Fakta kecil: ',
      soundOn: 'Matikan suara',
      soundOff: 'Nyalakan suara',
      themeToLight: 'Ganti ke mode terang',
      themeToDark: 'Ganti ke mode gelap',
      langLabel: 'Bahasa',
      backLabel: 'Kembali ke Little Lab',
      madeLead: 'Dibuat untuk',
      footerNote: 'Tanpa iklan, tanpa akun, tanpa skor.',
    },
    en: {
      docTitle: 'Fruits & Vegetables · Little Lab',
      metaDesc: 'Fruits & vegetables · pictures, Indonesian/English names, pronunciation, and short facts. Free, no ads, no account.',
      brand: 'Fruits & Vegetables',
      h1: 'Mengenal Buah & Sayur · Fruits & Vegetables',
      lead: 'Tap a fruit or vegetable to see its shape, name, and a little fact.',
      tabsLabel: 'Choose fruits or vegetables',
      tabFruit: 'Fruits',
      tabVeg: 'Vegetables',
      gridFruit: 'Fruit list',
      gridVeg: 'Vegetable list',
      parentTitle: 'For grown-ups',
      parentNote: 'In the kitchen, we often group foods into fruits and vegetables. Botanically, tomato is a fruit and corn is a grain; this app uses kitchen groups to keep it simple for children. Invite your child to name, smell, and safely taste new foods.',
      listen: 'Listen',
      close: 'Close',
      kindFruit: 'Fruit',
      kindVeg: 'Vegetable',
      otherPrefix: 'Indonesia: ',
      pronLead: 'Say it: ',
      factLead: 'Little fact: ',
      soundOn: 'Mute sound',
      soundOff: 'Turn sound on',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
      backLabel: 'Back to Little Lab',
      madeLead: 'Made for',
      footerNote: 'No ads, no account, no score.',
    },
  };

  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const metaDesc = document.querySelector('meta[name="description"]');
  const btnSound = document.getElementById('btnSound');
  const btnTheme = document.getElementById('btnTheme');
  const langSwitch = document.getElementById('langSwitch');
  const langBtns = Array.from(document.querySelectorAll('.lang-btn'));
  const tabFruit = document.getElementById('tabFruit');
  const tabVeg = document.getElementById('tabVeg');
  const tabs = [tabFruit, tabVeg];
  const foodPanel = document.getElementById('foodPanel');
  const foodGrid = document.getElementById('foodGrid');
  const countFruit = document.getElementById('countFruit');
  const countVeg = document.getElementById('countVeg');
  const detail = document.getElementById('detail');
  const detailUse = document.getElementById('detailUse');
  const detailArt = document.querySelector('.detail-art');
  const detailKind = document.getElementById('detailKind');
  const detailName = document.getElementById('detailName');
  const detailOther = document.getElementById('detailOther');
  const detailPron = document.getElementById('detailPron');
  const detailFact = document.getElementById('detailFact');
  const btnClose = document.getElementById('btnClose');
  const btnSpeakDetail = document.getElementById('btnSpeakDetail');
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
  let activeKind = 'fruit';
  let currentItem = null;
  let lastFocus = null;

  function t() {
    return TEXT[lang];
  }

  function otherLang() {
    return lang === 'id' ? 'en' : 'id';
  }

  function itemsFor(kind) {
    return ITEMS.filter((item) => item.kind === kind);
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

  function renderGrid() {
    const list = itemsFor(activeKind);
    foodGrid.innerHTML = list.map((item) => {
      const name = item[lang];
      const other = item[otherLang()];
      return `<button class="food-card ${item.kind}" type="button" data-key="${item.key}" aria-haspopup="dialog" aria-label="${name}, ${other}">
        <span class="food-art" aria-hidden="true"><img class="food-photo" src="https://cdn.littlelab.my.id/buah-sayur/img/${item.key}.jpg" alt="" loading="lazy" onerror="this.remove()"><svg viewBox="0 0 100 100"><use href="#${item.art}"></use></svg></span>
        <span class="food-name">${name}</span>
        <span class="food-en">${other}</span>
      </button>`;
    }).join('');
    foodGrid.setAttribute('aria-label', activeKind === 'fruit' ? t().gridFruit : t().gridVeg);
    foodPanel.setAttribute('aria-labelledby', activeKind === 'fruit' ? 'tabFruit' : 'tabVeg');
  }

  function renderDetail(item) {
    if (!item) return;
    const other = item[otherLang()];
    let detailPhoto = detailArt.querySelector('.food-photo');
    if (!detailPhoto) { detailPhoto = document.createElement('img'); detailPhoto.className = 'food-photo'; detailPhoto.alt = ''; detailPhoto.onerror = () => detailPhoto.remove(); detailArt.prepend(detailPhoto); }
    detailPhoto.src = 'https://cdn.littlelab.my.id/buah-sayur/img/' + item.key + '.jpg';
    detailUse.setAttribute('href', `#${item.art}`);
    detailUse.setAttribute('xlink:href', `#${item.art}`);
    detailArt.classList.toggle('veg', item.kind === 'veg');
    detailKind.textContent = item.kind === 'fruit' ? t().kindFruit : t().kindVeg;
    detailName.textContent = item[lang];
    detailOther.textContent = t().otherPrefix + other;
    detailPron.textContent = t().pronLead + item.pron[lang];
    detailFact.textContent = t().factLead + item.fact[lang];
    btnSpeakDetail.textContent = t().listen;
    btnSpeakDetail.setAttribute('aria-label', `${t().listen}: ${item[lang]}`);
  }

  function openDetail(key) {
    const item = ITEMS.find((candidate) => candidate.key === key);
    if (!item) return;
    currentItem = item;
    lastFocus = document.activeElement;
    renderDetail(item);
    if (typeof detail.showModal === 'function') {
      if (!detail.open) detail.showModal();
    } else {
      detail.setAttribute('open', '');
    }
    document.body.classList.add('dialog-open');
    btnClose.focus();
  }

  function closeDetail() {
    if (typeof detail.close === 'function' && detail.open) detail.close();
    else detail.removeAttribute('open');
    document.body.classList.remove('dialog-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function setKind(kind, focusTab) {
    activeKind = kind === 'veg' ? 'veg' : 'fruit';
    for (const tab of tabs) {
      const on = tab.dataset.kind === activeKind;
      tab.classList.toggle('on', on);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    }
    renderGrid();
    if (focusTab) {
      const tab = activeKind === 'fruit' ? tabFruit : tabVeg;
      tab.focus();
    }
  }

  if ('speechSynthesis' in window) { window.speechSynthesis.getVoices(); window.speechSynthesis.addEventListener?.('voiceschanged', () => window.speechSynthesis.getVoices()); }
  function speak(text) {
    if (!soundOn || !text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'id' ? 'id-ID' : 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1.04;
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith(lang));
      if (match) utterance.voice = match;
      window.speechSynthesis.resume(); window.speechSynthesis.speak(utterance);
    } catch (error) {
      /* Suara opsional; app tetap berjalan tanpa audio. */
    }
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
    renderGrid();
    if (detail.open && currentItem) renderDetail(currentItem);
  }

  /* Event listener untuk grid (event delegation). */
  foodGrid.addEventListener('click', function (event) {
    const card = event.target.closest('.food-card');
    if (card) openDetail(card.dataset.key);
  });

  btnClose.addEventListener('click', closeDetail);
  detail.addEventListener('click', function (event) {
    if (event.target === detail) closeDetail();
  });
  detail.addEventListener('close', function () {
    document.body.classList.remove('dialog-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  });

  btnSpeakDetail.addEventListener('click', function () {
    if (!currentItem) return;
    speak(`${currentItem[lang]}. ${currentItem.fact[lang]}`);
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

  for (const tab of tabs) {
    tab.addEventListener('click', function () {
      setKind(tab.dataset.kind);
    });
    tab.addEventListener('keydown', function (event) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const index = tabs.indexOf(document.activeElement);
      let next = index;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      setKind(tabs[next].dataset.kind, true);
    });
  }

  countFruit.textContent = String(itemsFor('fruit').length);
  countVeg.textContent = String(itemsFor('veg').length);
  applyLang(lang);
})();
