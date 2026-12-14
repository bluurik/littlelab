/* ============================================================
   Mengenal Hewan — Little Lab
   Foto asli (folder img/), nama Indonesia + Inggris,
   satu fakta singkat, panduan cara baca (teks), dan kelompok.

   - 4 tab kelompok: Rumahan, Liar, Laut, Kecil.
   - Ketuk kartu -> foto besar, nama, cara baca, info, fakta.
   - Panah / geser / tombol keyboard untuk pindah hewan.
   - Ketuk foto -> kejutan kecil (bintang & jejak kaki).
   - Mode Dark / Light dan bahasa Indonesia / English,
     tersimpan di localStorage ('littlelab.theme', 'littlelab.lang').

   Belum ada audio: suara hewan menyusul.
   Tanpa library, jalan offline.
   ============================================================ */
'use strict';

/* ---------------------------------------------------------- */
/* 1. DATA                                                    */
/*    name : nama Indonesia (id) dan Inggris (en)             */
/*    info : dua info kecil di kartu  [emoji, teks]           */
/*    fact : satu kalimat fakta                              */
/*    pron : panduan cara baca (bukan audio)                 */
/*           pron.en = cara baca nama Inggris (mode ID)      */
/*           pron.id = cara baca nama Indonesia (mode EN)    */
/* ---------------------------------------------------------- */
const GROUPS = [
  { id: 'rumahan', icon: '🏠', name: { id: 'Rumahan', en: 'Home' }, label: { id: 'Hewan rumahan', en: 'Home animals' } },
  { id: 'liar', icon: '🌳', name: { id: 'Liar', en: 'Wild' }, label: { id: 'Hewan liar', en: 'Wild animals' } },
  { id: 'laut', icon: '🌊', name: { id: 'Laut', en: 'Ocean' }, label: { id: 'Hewan laut', en: 'Ocean animals' } },
  { id: 'kecil', icon: '🐞', name: { id: 'Kecil', en: 'Small' }, label: { id: 'Hewan kecil', en: 'Small animals' } },
];

const ANIMALS = [
  /* --- hewan rumahan --- */
  {
    id: 'kucing', group: 'rumahan',
    name: { id: 'Kucing', en: 'Cat' },
    info: {
      id: [['🐾', 'Berkaki empat'], ['🍽️', 'Suka ikan']],
      en: [['🐾', 'Four legs'], ['🍽️', 'Loves fish']],
    },
    fact: {
      id: 'Kucing suka makan ikan dan berjemur di bawah sinar matahari.',
      en: 'Cats love to eat fish and nap in the warm sun.',
    },
    pron: { en: 'ket', id: 'KOO-ching' },
  },
  {
    id: 'anjing', group: 'rumahan',
    name: { id: 'Anjing', en: 'Dog' },
    info: {
      id: [['🐾', 'Berkaki empat'], ['🦴', 'Suka bermain']],
      en: [['🐾', 'Four legs'], ['🦴', 'Loves to play']],
    },
    fact: {
      id: 'Anjing suka bermain dan menjaga rumah.',
      en: 'Dogs love to play and guard the house.',
    },
    pron: { en: 'dog', id: 'AHN-jing' },
  },
  {
    id: 'ayam', group: 'rumahan',
    name: { id: 'Ayam', en: 'Chicken' },
    info: {
      id: [['🪶', 'Punya sayap'], ['🥚', 'Bertelur']],
      en: [['🪶', 'Has wings'], ['🥚', 'Lays eggs']],
    },
    fact: {
      id: 'Ayam berkokok di pagi hari dan bertelur.',
      en: 'Chickens crow in the morning and lay eggs.',
    },
    pron: { en: 'chi-ken', id: 'AH-yahm' },
  },
  {
    id: 'sapi', group: 'rumahan',
    name: { id: 'Sapi', en: 'Cow' },
    info: {
      id: [['🍼', 'Memberi susu'], ['🌿', 'Makan rumput']],
      en: [['🍼', 'Gives us milk'], ['🌿', 'Eats grass']],
    },
    fact: {
      id: 'Sapi makan rumput dan memberi kita susu.',
      en: 'Cows eat grass and give us milk.',
    },
    pron: { en: 'kau', id: 'SAH-pee' },
  },
  {
    id: 'kambing', group: 'rumahan',
    name: { id: 'Kambing', en: 'Goat' },
    info: {
      id: [['🐐', 'Punya tanduk'], ['🌿', 'Makan rumput']],
      en: [['🐐', 'Has horns'], ['🌿', 'Eats grass']],
    },
    fact: {
      id: 'Kambing punya tanduk dan suka melompat-lompat.',
      en: 'Goats have horns and love to jump around.',
    },
    pron: { en: 'gout', id: 'KAHM-bing' },
  },
  {
    id: 'bebek', group: 'rumahan',
    name: { id: 'Bebek', en: 'Duck' },
    info: {
      id: [['💧', 'Suka berenang'], ['🦶', 'Kaki berselaput']],
      en: [['💧', 'Loves to swim'], ['🦶', 'Webbed feet']],
    },
    fact: {
      id: 'Bebek suka berenang di air dan berjalan berbaris.',
      en: 'Ducks love to swim and walk in a line.',
    },
    pron: { en: 'dak', id: 'BEH-bek' },
  },

  /* --- hewan liar --- */
  {
    id: 'singa', group: 'liar',
    name: { id: 'Singa', en: 'Lion' },
    info: {
      id: [['👑', 'Raja hutan'], ['📣', 'Mengaum keras']],
      en: [['👑', 'King of the jungle'], ['📣', 'Roars loudly']],
    },
    fact: {
      id: 'Singa adalah raja hutan. Suaranya mengaum keras!',
      en: 'The lion is the king of the jungle. Its roar is loud!',
    },
    pron: { en: 'lai-en', id: 'SING-ah' },
  },
  {
    id: 'harimau', group: 'liar',
    name: { id: 'Harimau', en: 'Tiger' },
    info: {
      id: [['🟠', 'Bulunya belang'], ['🍖', 'Suka daging']],
      en: [['🟠', 'Striped fur'], ['🍖', 'Loves meat']],
    },
    fact: {
      id: 'Harimau punya belang hitam di seluruh tubuhnya.',
      en: 'Tigers have black stripes all over their bodies.',
    },
    pron: { en: 'tai-ger', id: 'HAH-ree-mow' },
  },
  {
    id: 'gajah', group: 'liar',
    name: { id: 'Gajah', en: 'Elephant' },
    info: {
      id: [['🦷', 'Gading panjang'], ['👂', 'Telinga lebar']],
      en: [['🦷', 'Long tusks'], ['👂', 'Big ears']],
    },
    fact: {
      id: 'Gajah punya belalai panjang dan telinga yang lebar.',
      en: 'Elephants have a long trunk and big, wide ears.',
    },
    pron: { en: 'e-le-fen', id: 'GAH-jah' },
  },
  {
    id: 'monyet', group: 'liar',
    name: { id: 'Monyet', en: 'Monkey' },
    info: {
      id: [['🌳', 'Pintar memanjat'], ['🍌', 'Suka pisang']],
      en: [['🌳', 'Great at climbing'], ['🍌', 'Loves bananas']],
    },
    fact: {
      id: 'Monyet pintar memanjat pohon dan suka makan pisang.',
      en: 'Monkeys are great at climbing trees and love eating bananas.',
    },
    pron: { en: 'mang-ki', id: 'MOHN-yet' },
  },
  {
    id: 'jerapah', group: 'liar',
    name: { id: 'Jerapah', en: 'Giraffe' },
    info: {
      id: [['📏', 'Hewan tertinggi'], ['🌿', 'Makan daun']],
      en: [['📏', 'Tallest animal'], ['🌿', 'Eats leaves']],
    },
    fact: {
      id: 'Jerapah adalah hewan paling tinggi. Lehernya sangat panjang.',
      en: 'Giraffes are the tallest animals. Their necks are very long.',
    },
    pron: { en: 'ji-raf', id: 'jeh-RAH-pah' },
  },
  {
    id: 'zebra', group: 'liar',
    name: { id: 'Zebra', en: 'Zebra' },
    info: {
      id: [['⚫', 'Belang hitam putih'], ['🐎', 'Seperti kuda']],
      en: [['⚫', 'Black and white stripes'], ['🐎', 'Like a horse']],
    },
    fact: {
      id: 'Zebra terlihat seperti kuda dengan baju belang hitam putih.',
      en: 'Zebras look like horses wearing black-and-white striped pajamas.',
    },
    pron: { en: 'zi-bra', id: 'ZEH-brah' },
  },

  /* --- hewan laut --- */
  {
    id: 'ikan', group: 'laut',
    name: { id: 'Ikan', en: 'Fish' },
    info: {
      id: [['💧', 'Hidup di air'], ['🫧', 'Bernapas dengan insang']],
      en: [['💧', 'Lives in water'], ['🫧', 'Breathes with gills']],
    },
    fact: {
      id: 'Ikan berenang di air dan bernapas dengan insang.',
      en: 'Fish swim in the water and breathe with their gills.',
    },
    pron: { en: 'fis', id: 'EE-kahn' },
  },
  {
    id: 'paus', group: 'laut',
    name: { id: 'Paus', en: 'Whale' },
    info: {
      id: [['🌊', 'Hidup di laut'], ['🐋', 'Paling besar di laut']],
      en: [['🌊', 'Lives in the ocean'], ['🐋', 'Biggest in the ocean']],
    },
    fact: {
      id: 'Paus adalah hewan paling besar di laut.',
      en: 'Whales are the biggest animals in the ocean.',
    },
    pron: { en: 'weil', id: 'PAH-oos' },
  },
  {
    id: 'lumba-lumba', group: 'laut',
    name: { id: 'Lumba-lumba', en: 'Dolphin' },
    info: {
      id: [['🌊', 'Hidup di laut'], ['🤸', 'Suka melompat']],
      en: [['🌊', 'Lives in the ocean'], ['🤸', 'Loves to leap']],
    },
    fact: {
      id: 'Lumba-lumba suka melompat di atas ombak dan sangat pintar.',
      en: 'Dolphins love to jump over waves and are very smart.',
    },
    pron: { en: 'dol-fin', id: 'LOOM-bah LOOM-bah' },
  },
  {
    id: 'gurita', group: 'laut',
    name: { id: 'Gurita', en: 'Octopus' },
    info: {
      id: [['8️⃣', 'Punya 8 lengan'], ['🌊', 'Hidup di laut']],
      en: [['8️⃣', 'Has 8 arms'], ['🌊', 'Lives in the ocean']],
    },
    fact: {
      id: 'Gurita punya delapan lengan yang lentur.',
      en: 'Octopuses have eight bendy arms.',
    },
    pron: { en: 'ok-to-pus', id: 'goo-REE-tah' },
  },
  {
    id: 'kepiting', group: 'laut',
    name: { id: 'Kepiting', en: 'Crab' },
    info: {
      id: [['🦀', 'Punya 2 capit'], ['↔️', 'Jalan miring']],
      en: [['🦀', 'Has 2 claws'], ['↔️', 'Walks sideways']],
    },
    fact: {
      id: 'Kepiting berjalan miring dan punya dua capit yang kuat.',
      en: 'Crabs walk sideways and have two strong claws.',
    },
    pron: { en: 'kreb', id: 'keh-PEE-ting' },
  },
  {
    id: 'kura-kura', group: 'laut',
    name: { id: 'Kura-kura', en: 'Turtle' },
    info: {
      id: [['🐢', 'Rumah di punggung'], ['🏊', 'Pintar berenang']],
      en: [['🐢', 'Home on its back'], ['🏊', 'Great swimmer']],
    },
    fact: {
      id: 'Kura-kura membawa rumahnya di punggung. Ia pintar berenang.',
      en: 'A turtle carries its home on its back. It is a great swimmer.',
    },
    pron: { en: 'ter-tel', id: 'KOO-rah KOO-rah' },
  },

  /* --- hewan kecil --- */
  {
    id: 'burung-hantu', group: 'kecil',
    name: { id: 'Burung Hantu', en: 'Owl' },
    info: {
      id: [['🌙', 'Terjaga di malam'], ['👀', 'Mata besar']],
      en: [['🌙', 'Awake at night'], ['👀', 'Big eyes']],
    },
    fact: {
      id: 'Burung hantu terjaga di malam hari dan matanya besar.',
      en: 'Owls stay awake at night and have big eyes.',
    },
    pron: { en: 'aul', id: 'BOO-roong HAHN-too' },
  },
  {
    id: 'kupu-kupu', group: 'kecil',
    name: { id: 'Kupu-kupu', en: 'Butterfly' },
    info: {
      id: [['🌸', 'Suka bunga'], ['🎨', 'Sayap berwarna']],
      en: [['🌸', 'Loves flowers'], ['🎨', 'Colorful wings']],
    },
    fact: {
      id: 'Kupu-kupu punya sayap berwarna indah dan suka bunga.',
      en: 'Butterflies have beautiful, colorful wings and love flowers.',
    },
    pron: { en: 'ba-ter-flai', id: 'KOO-poo KOO-poo' },
  },
  {
    id: 'lebah', group: 'kecil',
    name: { id: 'Lebah', en: 'Bee' },
    info: {
      id: [['🍯', 'Membuat madu'], ['🌸', 'Suka bunga']],
      en: [['🍯', 'Makes honey'], ['🌸', 'Loves flowers']],
    },
    fact: {
      id: 'Lebah terbang dari bunga ke bunga dan membuat madu.',
      en: 'Bees fly from flower to flower and make honey.',
    },
    pron: { en: 'bi', id: 'luh-BAH' },
  },
  {
    id: 'semut', group: 'kecil',
    name: { id: 'Semut', en: 'Ant' },
    info: {
      id: [['💪', 'Kuat mengangkat'], ['🤝', 'Suka kerja sama']],
      en: [['💪', 'Strong lifters'], ['🤝', 'Loves teamwork']],
    },
    fact: {
      id: 'Semut itu kecil, tetapi sangat kuat dan suka bekerja sama.',
      en: 'Ants are tiny but very strong, and they love working together.',
    },
    pron: { en: 'en', id: 'suh-MOOT' },
  },
  {
    id: 'tikus', group: 'kecil',
    name: { id: 'Tikus', en: 'Mouse' },
    info: {
      id: [['👂', 'Telinga besar'], ['🧀', 'Suka keju']],
      en: [['👂', 'Big ears'], ['🧀', 'Loves cheese']],
    },
    fact: {
      id: 'Tikus punya telinga besar, ekor panjang, dan suka keju.',
      en: 'Mice have big ears, long tails, and love cheese.',
    },
    pron: { en: 'maus', id: 'TEE-koos' },
  },
  {
    id: 'katak', group: 'kecil',
    name: { id: 'Katak', en: 'Frog' },
    info: {
      id: [['🦵', 'Pintar melompat'], ['💧', 'Dekat air']],
      en: [['🦵', 'Great jumper'], ['💧', 'Lives near water']],
    },
    fact: {
      id: 'Katak suka melompat dan tinggal di dekat air.',
      en: 'Frogs love to jump and live near water.',
    },
    pron: { en: 'frog', id: 'KAH-tahk' },
  },
];

const GROUP_BY_ID = {};
for (const g of GROUPS) GROUP_BY_ID[g.id] = g;

const PHOTO = (animal) => 'img/' + animal.id + '.jpg';

/* ---------------------------------------------------------- */
/* 2. TEKS ANTARMUKA (ID / EN)                                */
/* ---------------------------------------------------------- */
const TEXT = {
  id: {
    docTitle: 'Mengenal Hewan · Little Lab',
    metaDesc: 'Mengenal Hewan — ketuk foto hewan untuk melihat nama, cara baca, fakta singkat, dan kelompoknya. Ada mode terang/gelap dan bahasa Indonesia/English. Tanpa suara, tanpa iklan, jalan tanpa internet. Dibuat untuk Besta.',
    brand: 'Mengenal Hewan',
    lead: 'Ketuk hewan untuk melihat lebih dekat.',
    tabsLabel: 'Kelompok hewan',
    creditLead: 'Dibuat untuk',
    hintline: 'Geser foto atau ketuk panah untuk pindah hewan',
    close: 'Tutup',
    prev: 'Hewan sebelumnya',
    next: 'Hewan berikutnya',
    pronLead: 'Cara baca',
    photoAlt: (n) => 'Foto ' + n,
    photoAria: (n) => 'Foto ' + n + '. Ketuk untuk kejutan.',
    cardAria: (a, b) => a + ' (' + b + ')',
    themeToLight: 'Ganti ke mode terang',
    themeToDark: 'Ganti ke mode gelap',
    langLabel: 'Bahasa',
  },
  en: {
    docTitle: 'Animals · Little Lab',
    metaDesc: 'Animals — tap an animal photo to see its name, how to say it, a short fact, and its group. Light/dark mode and Indonesian/English available. No sound, no ads, works offline. Made for Besta.',
    brand: 'Animals',
    lead: 'Tap an animal to take a closer look.',
    tabsLabel: 'Animal groups',
    creditLead: 'Made for',
    hintline: 'Swipe the photo or tap the arrows to see more animals',
    close: 'Close',
    prev: 'Previous animal',
    next: 'Next animal',
    pronLead: 'Say',
    photoAlt: (n) => 'Photo of ' + n,
    photoAria: (n) => 'Photo of ' + n + '. Tap for a surprise.',
    cardAria: (a, b) => a + ' (' + b + ')',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    langLabel: 'Language',
  },
};

/* ---------------------------------------------------------- */
/* 3. ELEMEN                                                  */
/* ---------------------------------------------------------- */
const root = document.documentElement;
const metaDesc = document.querySelector('meta[name="description"]');
const metaTheme = document.querySelector('meta[name="theme-color"]');
const brandText = document.getElementById('brandText');
const leadEl = document.getElementById('lead');
const tabsEl = document.getElementById('tabs');
const gridEl = document.getElementById('grid');
const creditLead = document.getElementById('creditLead');
const btnTheme = document.getElementById('btnTheme');
const langSwitch = document.getElementById('langSwitch');
const langBtns = Array.from(langSwitch.querySelectorAll('.lang-btn'));

const detailEl = document.getElementById('detail');
const sheetEl = document.getElementById('sheet');
const dClose = document.getElementById('dClose');
const dPhoto = document.getElementById('dPhoto');
const dImg = document.getElementById('dImg');
const burstEl = document.getElementById('burst');
const dName = document.getElementById('dName');
const dNameText = document.getElementById('dNameText');
const dEn = document.getElementById('dEn');
const dPron = document.getElementById('dPron');
const dChips = document.getElementById('dChips');
const dFact = document.getElementById('dFact');
const dPrev = document.getElementById('dPrev');
const dNext = document.getElementById('dNext');
const dCount = document.getElementById('dCount');
const hintlineEl = document.getElementById('hintline');

/* ---------------------------------------------------------- */
/* 4. PENYIMPANAN & TEMA / BAHASA                             */
/* ---------------------------------------------------------- */
const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
};

let lang = store.get('littlelab.lang') === 'en' ? 'en' : 'id';
let theme = store.get('littlelab.theme') === 'light' ? 'light' : 'dark';

const otherLang = () => (lang === 'id' ? 'en' : 'id');
const T = () => TEXT[lang];

function applyTheme() {
  root.dataset.theme = theme;
  if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#05081a');
  const t = T();
  const toLight = theme === 'dark';
  const label = toLight ? t.themeToLight : t.themeToDark;
  btnTheme.textContent = toLight ? '☀️' : '🌙';
  btnTheme.setAttribute('aria-label', label);
  btnTheme.title = label;
}

function applyLang() {
  const t = T();
  root.lang = lang;
  document.title = t.docTitle;
  if (metaDesc) metaDesc.setAttribute('content', t.metaDesc);

  brandText.textContent = t.brand;
  leadEl.textContent = t.lead;
  tabsEl.setAttribute('aria-label', t.tabsLabel);
  creditLead.textContent = t.creditLead;
  hintlineEl.textContent = t.hintline;
  langSwitch.setAttribute('aria-label', t.langLabel);
  dClose.setAttribute('aria-label', t.close);
  dPrev.setAttribute('aria-label', t.prev);
  dNext.setAttribute('aria-label', t.next);

  for (const b of langBtns) {
    const on = b.dataset.lang === lang;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  }

  applyTheme();
  buildTabs();
  renderGrid();
  if (!detailEl.hidden && openIndex >= 0) renderDetail();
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

/* ---------------------------------------------------------- */
/* 5. STATUS                                                  */
/* ---------------------------------------------------------- */
let activeGroup = GROUPS[0].id;
let viewList = [];      // hewan di kelompok yang sedang tampil
let openIndex = -1;     // indeks hewan di kartu besar
let closeTimer = 0;
let lastFocus = null;
let suppressPhotoClick = false;

/* ---------------------------------------------------------- */
/* 6. TAB KELOMPOK                                            */
/* ---------------------------------------------------------- */
function buildTabs() {
  tabsEl.innerHTML = GROUPS.map((g) => `
    <button class="tab" type="button" role="tab" id="tab-${g.id}" data-group="${g.id}"
      aria-selected="${g.id === activeGroup}" aria-controls="grid">
      <span class="ico" aria-hidden="true">${g.icon}</span>${g.name[lang]}
    </button>`).join('');
  gridEl.setAttribute('aria-labelledby', 'tab-' + activeGroup);
}

function selectGroup(groupId) {
  if (groupId === activeGroup) return;
  activeGroup = groupId;
  for (const tab of tabsEl.children) {
    tab.setAttribute('aria-selected', String(tab.dataset.group === groupId));
  }
  renderGrid();
}

function animalsOf(groupId) {
  return ANIMALS.filter((a) => a.group === groupId);
}

/* ---------------------------------------------------------- */
/* 7. GRID HEWAN                                              */
/* ---------------------------------------------------------- */
function renderGrid() {
  const t = T();
  const other = otherLang();
  viewList = animalsOf(activeGroup);
  gridEl.setAttribute('aria-labelledby', 'tab-' + activeGroup);
  gridEl.innerHTML = viewList.map((a, i) => {
    const main = a.name[lang];
    const sub = a.name[other];
    return `
    <button class="animal" type="button" data-index="${i}"
      style="animation-delay:${Math.min(i, 8) * 30}ms" aria-label="${t.cardAria(main, sub)}">
      <span class="photo">
        <img src="${PHOTO(a)}" alt="${t.photoAlt(main)}" decoding="async" draggable="false" />
      </span>
      <span class="nm">${main}</span>
      <span class="en">${sub}</span>
    </button>`;
  }).join('');
}

tabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  selectGroup(tab.dataset.group);
});

tabsEl.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const tabs = Array.from(tabsEl.querySelectorAll('.tab'));
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
  next.focus();
  selectGroup(next.dataset.group);
});

gridEl.addEventListener('click', (e) => {
  const card = e.target.closest('.animal');
  if (!card) return;
  openDetail(Number(card.dataset.index), card);
});

/* ---------------------------------------------------------- */
/* 8. KARTU BESAR                                             */
/* ---------------------------------------------------------- */
function openDetail(index, fromEl) {
  openIndex = index;
  lastFocus = fromEl || document.activeElement;
  renderDetail();
  clearTimeout(closeTimer);
  detailEl.hidden = false;
  document.body.classList.add('locked');
  void detailEl.offsetWidth;          // mulai transisi dari keadaan tersembunyi
  detailEl.classList.add('open');
  sheetEl.focus({ preventScroll: true });
}

function closeDetail() {
  if (detailEl.hidden) return;
  detailEl.classList.remove('open');
  document.body.classList.remove('locked');
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    detailEl.hidden = true;
    openIndex = -1;
    if (lastFocus && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
  }, 230);
}

function renderDetail() {
  const a = viewList[openIndex];
  if (!a) return;
  const t = T();
  const other = otherLang();
  const group = GROUP_BY_ID[a.group];
  const main = a.name[lang];
  const sub = a.name[other];

  dNameText.textContent = main;
  dEn.textContent = '(' + sub + ')';

  // panduan cara baca untuk nama dari bahasa satunya (teks, bukan audio)
  const guide = a.pron[other];
  dPron.innerHTML = `<span class="pron-ico" aria-hidden="true">💬</span> ` +
    `<span class="pron-lead">${t.pronLead}</span> ` +
    `<span class="pron-word">${sub}</span>: ` +
    `<strong class="pron-guide">${guide}</strong>`;

  dFact.textContent = a.fact[lang];

  const info = [[group.icon, group.label[lang]]].concat(a.info[lang]);
  dChips.innerHTML = info.map(([icon, text]) => `
    <span class="chip"><span class="chip-icon" aria-hidden="true">${icon}</span>${text}</span>`).join('');

  dImg.alt = t.photoAlt(main);
  dImg.src = PHOTO(a);
  dPhoto.setAttribute('aria-label', t.photoAria(main));
  dImg.classList.remove('swap');
  void dImg.offsetWidth;
  dImg.classList.add('swap');

  burstEl.textContent = '';
  dCount.textContent = (openIndex + 1) + ' / ' + viewList.length;
  sheetEl.scrollTop = 0;
}

function step(dir) {
  if (openIndex < 0 || !viewList.length) return;
  openIndex = (openIndex + dir + viewList.length) % viewList.length;
  renderDetail();
}

dClose.addEventListener('click', closeDetail);
dPrev.addEventListener('click', () => step(-1));
dNext.addEventListener('click', () => step(1));

// ketuk latar = tutup
detailEl.addEventListener('click', (e) => {
  if (e.target === detailEl) closeDetail();
});

/* ---------------------------------------------------------- */
/* 9. GESER (SWIPE) & KEYBOARD                                */
/* ---------------------------------------------------------- */
let swipe = null;

sheetEl.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
});

sheetEl.addEventListener('pointerup', (e) => {
  if (!swipe || e.pointerId !== swipe.id) return;
  const s = swipe;
  swipe = null;
  const dx = e.clientX - s.x;
  const dy = e.clientY - s.y;
  const dt = performance.now() - s.t;

  if (Math.abs(dx) > 16 || Math.abs(dy) > 16) {
    // jangan anggap tap pada foto kalau tadi menggeser
    suppressPhotoClick = true;
    setTimeout(() => { suppressPhotoClick = false; }, 60);
  }
  if (dt < 800 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    step(dx < 0 ? 1 : -1);
  }
});

sheetEl.addEventListener('pointercancel', () => { swipe = null; });

window.addEventListener('keydown', (e) => {
  if (detailEl.hidden) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeDetail();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    step(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    step(1);
  }
});

/* ---------------------------------------------------------- */
/* 10. KEJUTAN KETUK FOTO                                     */
/* ---------------------------------------------------------- */
const SPARKS = ['✨', '⭐', '💛', '🐾', '✨', '💚', '⭐', '🐾'];

function sparkle(x, y) {
  if (burstEl.childElementCount > 30) burstEl.textContent = '';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const span = document.createElement('span');
    span.className = 'spark';
    span.textContent = SPARKS[i % SPARKS.length];
    const angle = (Math.PI * 2 * i) / n + Math.random() * 0.6;
    const dist = 42 + Math.random() * 46;
    span.style.setProperty('--x', x + 'px');
    span.style.setProperty('--y', y + 'px');
    span.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    span.style.setProperty('--dy', (Math.sin(angle) * dist - 14) + 'px');
    span.style.setProperty('--r', (Math.random() * 70 - 35) + 'deg');
    span.style.setProperty('--s', (0.9 + Math.random() * 0.6).toFixed(2));
    span.style.setProperty('--fs', (16 + Math.random() * 12).toFixed(0) + 'px');
    span.addEventListener('animationend', () => span.remove());
    burstEl.append(span);
  }
}

dPhoto.addEventListener('click', (e) => {
  if (suppressPhotoClick) {
    suppressPhotoClick = false;
    return;
  }

  dImg.classList.remove('pop');
  void dImg.offsetWidth;
  dImg.classList.add('pop');

  const rect = dPhoto.getBoundingClientRect();
  let x = e.clientX;
  let y = e.clientY;
  if (!x && !y) {           // dipicu lewat keyboard
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }
  sparkle(x - rect.left, y - rect.top);
});

/* ---------------------------------------------------------- */
/* 11. MULAI                                                  */
/* ---------------------------------------------------------- */
applyLang();
