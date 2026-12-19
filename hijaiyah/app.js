/* ============================================================
   Huruf Hijaiyah · Little Lab
   Halaman terpisah untuk 28 huruf hijaiyah inti.

   - Ketuk kartu -> tulisan Arab besar, nama Latin, cara baca,
     contoh kata Arab berharakat, dan arti dua bahasa.
   - Tombol speaker memakai voice bawaan perangkat. Speaker Arab
     mencoba voice ar-SA lalu kembali ke nama Latin.
   - Panah / geser / keyboard untuk pindah huruf.
   - Mode Dark / Light dan bahasa Indonesia / English,
     tersimpan di localStorage ('littlelab.theme', 'littlelab.lang').

   Tanpa file audio, tanpa library, tanpa akun.
   ============================================================ */
'use strict';

/* ---------------------------------------------------------- */
/* 1. DATA                                                    */
/* ---------------------------------------------------------- */
const LETTERS = [
  { glyph: 'ا', fathahAr: 'اَ', fathah: 'a', name: { id: 'Alif', en: 'Alif' }, pron: { id: 'a-lif', en: 'a-lif' }, sayAr: 'أَلِف', wordAr: 'أَسَد', wordLatin: 'asad', word: { id: 'singa', en: 'lion' } },
  { glyph: 'ب', fathahAr: 'بَ', fathah: 'ba', name: { id: 'Ba', en: 'Ba' }, pron: { id: 'ba', en: 'ba' }, sayAr: 'بَاء', wordAr: 'بَيْت', wordLatin: 'bayt', word: { id: 'rumah', en: 'house' } },
  { glyph: 'ت', fathahAr: 'تَ', fathah: 'ta', name: { id: 'Ta', en: 'Ta' }, pron: { id: 'ta', en: 'ta' }, sayAr: 'تَاء', wordAr: 'تُفَّاح', wordLatin: 'tuffah', word: { id: 'apel', en: 'apple' } },
  { glyph: 'ث', fathahAr: 'ثَ', fathah: 'tsa', name: { id: 'Tsa', en: 'Tsa' }, pron: { id: 'tsa', en: 'tsa' }, sayAr: 'ثَاء', wordAr: 'ثَعْلَب', wordLatin: 'tsa‘lab', word: { id: 'rubah', en: 'fox' } },
  { glyph: 'ج', fathahAr: 'جَ', fathah: 'ja', name: { id: 'Jim', en: 'Jim' }, pron: { id: 'jim', en: 'jim' }, sayAr: 'جِيم', wordAr: 'جَمَل', wordLatin: 'jamal', word: { id: 'unta', en: 'camel' } },
  { glyph: 'ح', fathahAr: 'حَ', fathah: 'ha', name: { id: 'Ha', en: 'Ha' }, pron: { id: 'ha', en: 'ha' }, sayAr: 'حَاء', wordAr: 'حِصَان', wordLatin: 'hisan', word: { id: 'kuda', en: 'horse' } },
  { glyph: 'خ', fathahAr: 'خَ', fathah: 'kha', name: { id: 'Kho', en: 'Kho' }, pron: { id: 'kho', en: 'kho' }, sayAr: 'خَاء', wordAr: 'خُبْز', wordLatin: 'khubz', word: { id: 'roti', en: 'bread' } },
  { glyph: 'د', fathahAr: 'دَ', fathah: 'da', name: { id: 'Dal', en: 'Dal' }, pron: { id: 'dal', en: 'dal' }, sayAr: 'دَال', wordAr: 'دُبّ', wordLatin: 'dubb', word: { id: 'beruang', en: 'bear' } },
  { glyph: 'ذ', fathahAr: 'ذَ', fathah: 'dza', name: { id: 'Dzal', en: 'Dzal' }, pron: { id: 'dzal', en: 'dzal' }, sayAr: 'ذَال', wordAr: 'ذِئْب', wordLatin: 'dzi’b', word: { id: 'serigala', en: 'wolf' } },
  { glyph: 'ر', fathahAr: 'رَ', fathah: 'ra', name: { id: 'Ra', en: 'Ra' }, pron: { id: 'ra', en: 'ra' }, sayAr: 'رَاء', wordAr: 'رَأْس', wordLatin: 'ra’s', word: { id: 'kepala', en: 'head' } },
  { glyph: 'ز', fathahAr: 'زَ', fathah: 'za', name: { id: 'Zai', en: 'Zai' }, pron: { id: 'zai', en: 'zai' }, sayAr: 'زَاي', wordAr: 'زَرَافَة', wordLatin: 'zarafah', word: { id: 'jerapah', en: 'giraffe' } },
  { glyph: 'س', fathahAr: 'سَ', fathah: 'sa', name: { id: 'Sin', en: 'Sin' }, pron: { id: 'sin', en: 'sin' }, sayAr: 'سِين', wordAr: 'سَمَك', wordLatin: 'samak', word: { id: 'ikan', en: 'fish' } },
  { glyph: 'ش', fathahAr: 'شَ', fathah: 'sya', name: { id: 'Syin', en: 'Syin' }, pron: { id: 'syin', en: 'syin' }, sayAr: 'شِين', wordAr: 'شَمْس', wordLatin: 'syams', word: { id: 'matahari', en: 'sun' } },
  { glyph: 'ص', fathahAr: 'صَ', fathah: 'sha', name: { id: 'Shad', en: 'Shad' }, pron: { id: 'shad', en: 'shad' }, sayAr: 'صَاد', wordAr: 'صَقْر', wordLatin: 'shaqr', word: { id: 'elang', en: 'falcon' } },
  { glyph: 'ض', fathahAr: 'ضَ', fathah: 'dha', name: { id: 'Dhad', en: 'Dhad' }, pron: { id: 'dhad', en: 'dhad' }, sayAr: 'ضَاد', wordAr: 'ضِفْدَع', wordLatin: 'dhifda‘', word: { id: 'katak', en: 'frog' } },
  { glyph: 'ط', fathahAr: 'طَ', fathah: 'tha', name: { id: 'Tha', en: 'Tha' }, pron: { id: 'tha', en: 'tha' }, sayAr: 'طَاء', wordAr: 'طَائِر', wordLatin: 'tha’ir', word: { id: 'burung', en: 'bird' } },
  { glyph: 'ظ', fathahAr: 'ظَ', fathah: 'zha', name: { id: 'Zha', en: 'Zha' }, pron: { id: 'zha', en: 'zha' }, sayAr: 'ظَاء', wordAr: 'ظِلّ', wordLatin: 'zhill', word: { id: 'bayangan', en: 'shadow' } },
  { glyph: 'ع', fathahAr: 'عَ', fathah: '‘a', name: { id: 'Ain', en: 'Ain' }, pron: { id: 'a-in', en: 'a-in' }, sayAr: 'عَيْن', wordAr: 'عِنَب', wordLatin: '‘inab', word: { id: 'anggur', en: 'grapes' } },
  { glyph: 'غ', fathahAr: 'غَ', fathah: 'gha', name: { id: 'Ghain', en: 'Ghain' }, pron: { id: 'gha-in', en: 'gha-in' }, sayAr: 'غَيْن', wordAr: 'غَزَال', wordLatin: 'ghazal', word: { id: 'kijang', en: 'gazelle' } },
  { glyph: 'ف', fathahAr: 'فَ', fathah: 'fa', name: { id: 'Fa', en: 'Fa' }, pron: { id: 'fa', en: 'fa' }, sayAr: 'فَاء', wordAr: 'فِيل', wordLatin: 'fil', word: { id: 'gajah', en: 'elephant' } },
  { glyph: 'ق', fathahAr: 'قَ', fathah: 'qa', name: { id: 'Qaf', en: 'Qaf' }, pron: { id: 'qaf', en: 'qaf' }, sayAr: 'قَاف', wordAr: 'قَمَر', wordLatin: 'qamar', word: { id: 'bulan', en: 'moon' } },
  { glyph: 'ك', fathahAr: 'كَ', fathah: 'ka', name: { id: 'Kaf', en: 'Kaf' }, pron: { id: 'kaf', en: 'kaf' }, sayAr: 'كَاف', wordAr: 'كِتَاب', wordLatin: 'kitab', word: { id: 'buku', en: 'book' } },
  { glyph: 'ل', fathahAr: 'لَ', fathah: 'la', name: { id: 'Lam', en: 'Lam' }, pron: { id: 'lam', en: 'lam' }, sayAr: 'لَام', wordAr: 'لَيْمُون', wordLatin: 'laymun', word: { id: 'lemon', en: 'lemon' } },
  { glyph: 'م', fathahAr: 'مَ', fathah: 'ma', name: { id: 'Mim', en: 'Mim' }, pron: { id: 'mim', en: 'mim' }, sayAr: 'مِيم', wordAr: 'مَاء', wordLatin: 'ma’', word: { id: 'air', en: 'water' } },
  { glyph: 'ن', fathahAr: 'نَ', fathah: 'na', name: { id: 'Nun', en: 'Nun' }, pron: { id: 'nun', en: 'nun' }, sayAr: 'نُون', wordAr: 'نَجْم', wordLatin: 'najm', word: { id: 'bintang', en: 'star' } },
  { glyph: 'و', fathahAr: 'وَ', fathah: 'wa', name: { id: 'Wau', en: 'Wau' }, pron: { id: 'wau', en: 'wau' }, sayAr: 'وَاو', wordAr: 'وَرْد', wordLatin: 'ward', word: { id: 'bunga mawar', en: 'rose' } },
  { glyph: 'ه', fathahAr: 'هَ', fathah: 'ha', name: { id: 'Ha', en: 'Ha' }, pron: { id: 'ha', en: 'ha' }, sayAr: 'هَاء', wordAr: 'هِلَال', wordLatin: 'hilal', word: { id: 'bulan sabit', en: 'crescent' } },
  { glyph: 'ي', fathahAr: 'يَ', fathah: 'ya', name: { id: 'Ya', en: 'Ya' }, pron: { id: 'ya', en: 'ya' }, sayAr: 'يَاء', wordAr: 'يَد', wordLatin: 'yad', word: { id: 'tangan', en: 'hand' } },
];

/* ---------------------------------------------------------- */
/* 2. TEKS UI                                                 */
/* ---------------------------------------------------------- */
const TEXT = {
  id: {
    docTitle: 'Huruf Hijaiyah · Little Lab',
    metaDesc: 'Huruf Hijaiyah · kenali 28 huruf hijaiyah inti. Ketuk huruf untuk melihat tulisan Arab, nama, cara baca, contoh, dan mendengar suaranya. Mode terang/gelap dan bahasa Indonesia/English. Tanpa iklan dan tanpa akun. Dibuat untuk Besta.',
    brand: 'Huruf Hijaiyah',
    lead: 'Ketuk huruf hijaiyah untuk melihat tulisan dan namanya.',
    gridLabel: 'Huruf hijaiyah',
    creditLead: 'Dibuat untuk',
    hintline: 'Geser atau ketuk panah untuk pindah huruf',
    themeToLight: 'Ganti ke mode terang',
    themeToDark: 'Ganti ke mode gelap',
    langLabel: 'Bahasa',
    close: 'Tutup',
    prev: 'Huruf sebelumnya',
    next: 'Huruf berikutnya',
    tapSurprise: 'Ketuk huruf untuk kejutan',
    pronLead: 'Cara baca',
    example: 'Contoh',
    arabicListen: 'Dengarkan huruf Arab',
    letterNumber: (n) => `Huruf ke-${n}`,
    listen: (name) => `Dengarkan ${name}`,
    card: (name, example) => `Huruf ${name}, contoh ${example}`,
    fact: (name, n) => `${name} adalah huruf ke-${n} dalam urutan Ummi Alif–Ya.`,
    ummiTag: 'Metode Ummi · Jilid 1',
    orderHint: 'Urutan Alif–Ya, dari kanan ke kiri',
    modeLabel: 'Tahap belajar',
    modeLetters: 'Huruf',
    modeFathah: 'Fathah',
    ummiChip: 'Ummi Jilid 1',
    fathahLead: 'Fathah',
    fathahListen: 'Dengarkan bacaan fathah',
    fathahListenSound: (sound) => `Dengarkan bacaan ${sound}`,
    cardFathah: (name, sound) => `Huruf ${name} berharakat fathah, dibaca ${sound}`,
  },
  en: {
    docTitle: 'Hijaiyah Letters · Little Lab',
    metaDesc: 'Hijaiyah Letters · learn 28 core hijaiyah letters. Tap a letter to see the Arabic script, name, pronunciation, example, and hear it. Light/dark mode and Indonesian/English. No ads and no account. Made for Besta.',
    brand: 'Hijaiyah Letters',
    lead: 'Tap a hijaiyah letter to see its script and name.',
    gridLabel: 'Hijaiyah letters',
    creditLead: 'Made for',
    hintline: 'Swipe or tap the arrows to move between letters',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    langLabel: 'Language',
    close: 'Close',
    prev: 'Previous letter',
    next: 'Next letter',
    tapSurprise: 'Tap the letter for a surprise',
    pronLead: 'Say',
    example: 'Example',
    arabicListen: 'Hear the Arabic letter',
    letterNumber: (n) => `Letter ${n}`,
    listen: (name) => `Listen to ${name}`,
    card: (name, example) => `Hijaiyah letter ${name}, example ${example}`,
    fact: (name, n) => `${name} is letter ${n} in the Ummi Alif–Ya sequence.`,
    ummiTag: 'Ummi Method · Level 1',
    orderHint: 'Alif–Ya order, right to left',
    modeLabel: 'Learning stage',
    modeLetters: 'Letters',
    modeFathah: 'Fathah',
    ummiChip: 'Ummi Level 1',
    fathahLead: 'Fathah',
    fathahListen: 'Hear the fathah reading',
    fathahListenSound: (sound) => `Hear ${sound}`,
    cardFathah: (name, sound) => `Hijaiyah letter ${name} with fathah, read ${sound}`,
  },
};

/* ---------------------------------------------------------- */
/* 3. ELEMEN & STATE                                          */
/* ---------------------------------------------------------- */
const root = document.documentElement;
const metaDesc = document.querySelector('meta[name="description"]');
const metaTheme = document.querySelector('meta[name="theme-color"]');
const gridEl = document.getElementById('grid');
const btnTheme = document.getElementById('btnTheme');
const langSwitch = document.getElementById('langSwitch');
const langBtns = Array.from(langSwitch.querySelectorAll('.lang-btn'));
const modeSwitch = document.getElementById('modeSwitch');
const modeBtns = Array.from(modeSwitch.querySelectorAll('.mode-btn'));
const i18nEls = Array.from(document.querySelectorAll('[data-i18n]'));
const i18nAria = Array.from(document.querySelectorAll('[data-i18n-aria]'));

const detailEl = document.getElementById('detail');
const sheetEl = document.getElementById('sheet');
const dGlyphBtn = document.getElementById('dGlyphBtn');
const dGlyph = document.getElementById('dGlyph');
const dNameText = document.getElementById('dNameText');
const dEn = document.getElementById('dEn');
const dSayMain = document.getElementById('dSayMain');
const dPron = document.getElementById('dPron');
const dFathah = document.getElementById('dFathah');
const dExample = document.getElementById('dExample');
const dChips = document.getElementById('dChips');
const dFact = document.getElementById('dFact');
const dCount = document.getElementById('dCount');
const dPrev = document.getElementById('dPrev');
const dNext = document.getElementById('dNext');
const dClose = document.getElementById('dClose');

const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
};

let lang = store.get('littlelab.lang') === 'id' ? 'id' : 'en';
let theme = store.get('littlelab.theme') === 'dark' ? 'dark' : 'light';
let ummiMode = 'huruf';
let openIndex = -1;
let closeTimer = 0;
let lastFocus = null;
let openedAt = 0;
let suppressGlyphClick = false;

const T = () => TEXT[lang];
const otherLang = () => lang === 'id' ? 'en' : 'id';

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

/* ---------------------------------------------------------- */
/* 4. TEMA & BAHASA                                           */
/* ---------------------------------------------------------- */
function applyTheme() {
  root.dataset.theme = theme;
  if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f7f3ea' : '#05081a');
  const t = T();
  const label = theme === 'dark' ? t.themeToLight : t.themeToDark;
  btnTheme.setAttribute('aria-label', label);
  btnTheme.title = label;
}

function applyLang() {
  const t = T();
  root.lang = lang;
  root.dataset.lang = lang;
  document.title = t.docTitle;
  if (metaDesc) metaDesc.setAttribute('content', t.metaDesc);

  for (const el of i18nEls) el.textContent = t[el.dataset.i18n];
  for (const el of i18nAria) el.setAttribute('aria-label', t[el.dataset.i18nAria]);

  langSwitch.setAttribute('aria-label', t.langLabel);
  for (const b of langBtns) {
    const on = b.dataset.lang === lang;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  }
  modeSwitch.setAttribute('aria-label', t.modeLabel);
  updateModeUI();

  dClose.setAttribute('aria-label', t.close);
  dPrev.setAttribute('aria-label', t.next);
  dNext.setAttribute('aria-label', t.prev);
  dGlyphBtn.setAttribute('aria-label', t.tapSurprise);

  renderGrid();
  if (!detailEl.hidden) renderDetail();
  applyTheme();
}

/* ---------------------------------------------------------- */
/* 5. SUARA (Web Speech API)                                  */
/* ---------------------------------------------------------- */
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const BCP47 = { id: 'id-ID', en: 'en-US', ar: 'ar-SA' };
const SAY_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M11 5 6 9H3v6h3l5 4V5z" />' +
  '<path d="M15.2 8.8a4.6 4.6 0 0 1 0 6.4" />' +
  '<path d="M18.2 6a8.6 8.6 0 0 1 0 12" />' +
  '</svg>';

let activeSayBtn = null;

if (!canSpeak) root.classList.add('no-tts');

function findVoice(code) {
  if (!canSpeak) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const want = (BCP47[code] || code).toLowerCase();
  const norm = (v) => String(v.lang || '').replace('_', '-').toLowerCase();
  return voices.find((v) => norm(v) === want) ||
    voices.find((v) => norm(v).startsWith(code + '-')) ||
    voices.find((v) => norm(v).startsWith(code)) ||
    null;
}

function clearSayState() {
  if (activeSayBtn) activeSayBtn.classList.remove('speaking');
  activeSayBtn = null;
}

function stopSpeech() {
  if (canSpeak) {
    try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
  }
  clearSayState();
}

function speakText(text, code, btn) {
  if (!canSpeak || !text) return false;
  stopSpeech();
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = BCP47[code] || code;
    utter.rate = code === 'ar' ? 0.72 : 0.82;
    utter.pitch = code === 'id' ? 1.04 : 1;
    const voice = findVoice(code);
    if (voice) utter.voice = voice;

    if (btn) {
      activeSayBtn = btn;
      btn.classList.add('speaking');
    }
    const done = () => {
      if (activeSayBtn === btn) clearSayState();
    };
    utter.onend = done;
    utter.onerror = done;
    window.speechSynthesis.speak(utter);
    return true;
  } catch (e) {
    clearSayState();
    return false;
  }
}

/* Rekaman asli dari CDN (bukan TTS): huruf/1-28.m4a + fathah/1-28.m4a */
let recAudio = null;
function playRecording(kind, index, btn) {
  stopSpeech();
  try {
    if (recAudio) { recAudio.pause(); recAudio.currentTime = 0; }
    recAudio = new Audio('https://cdn.littlelab.my.id/hijaiyah/audio/' + kind + '/' + (index + 1) + '.m4a');
    if (btn) { activeSayBtn = btn; btn.classList.add('speaking'); }
    recAudio.onended = clearSayState;
    recAudio.onerror = clearSayState;
    recAudio.play();
    return true;
  } catch (e) { clearSayState(); return false; }
}

/* ---------------------------------------------------------- */
/* 6. GRID                                                    */
/* ---------------------------------------------------------- */
function updateModeUI() {
  for (const b of modeBtns) {
    const on = b.dataset.mode === ummiMode;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  }
}

function renderGrid() {
  const t = T();
  const isFathah = ummiMode === 'fathah';
  gridEl.dataset.harakat = ummiMode;
  gridEl.innerHTML = LETTERS.map((a, i) => {
    const label = isFathah
      ? t.cardFathah(a.name[lang], a.fathah)
      : t.card(a.name[lang], a.wordLatin);
    return `
      <button class="letter" type="button" data-index="${i}" aria-label="${esc(label)}">
        <span class="glyph" lang="ar" dir="rtl">${esc(isFathah ? a.fathahAr : a.glyph)}</span>
        <span class="nm">${esc(a.name[lang])}</span>
        <span class="ex">${esc(isFathah ? a.fathah : a.wordLatin)}</span>
      </button>`;
  }).join('');
}

/* ---------------------------------------------------------- */
/* 7. KARTU BESAR                                             */
/* ---------------------------------------------------------- */
const ghostClick = () => performance.now() - openedAt < 400;

function openDetail(index, fromEl) {
  openIndex = index;
  lastFocus = fromEl || document.activeElement;
  renderDetail();
  clearTimeout(closeTimer);
  openedAt = performance.now();
  detailEl.hidden = false;
  root.classList.add('locked');
  document.body.classList.add('locked');
  void detailEl.offsetWidth;
  detailEl.classList.add('open');
  try { sheetEl.focus({ preventScroll: true }); } catch (e) { sheetEl.focus(); }
}

function closeDetail() {
  if (detailEl.hidden) return;
  stopSpeech();
  detailEl.classList.remove('open');
  root.classList.remove('locked');
  document.body.classList.remove('locked');
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    detailEl.hidden = true;
    openIndex = -1;
    if (lastFocus && document.contains(lastFocus)) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
  }, 230);
}

function renderDetail() {
  const a = LETTERS[openIndex];
  if (!a) return;
  stopSpeech();

  const t = T();
  const other = otherLang();
  const isFathah = ummiMode === 'fathah';

  dGlyph.textContent = isFathah ? a.fathahAr : a.glyph;
  dGlyph.classList.add('arabic');
  dGlyph.setAttribute('lang', 'ar');
  dGlyph.setAttribute('dir', 'rtl');

  dNameText.textContent = a.name[lang];
  dEn.textContent = '';

  const mainLabel = t.listen(a.name[lang]);
  dSayMain.setAttribute('aria-label', mainLabel);
  dSayMain.title = mainLabel;

  dPron.innerHTML = '<span class="pron-lead"></span> ' +
    '<span class="pron-word"></span><span class="pron-sep">:</span> ' +
    '<strong class="pron-guide"></strong>' +
    `<button class="say say-sm" type="button">${SAY_SVG}</button>`;
  const pronLead = dPron.querySelector('.pron-lead');
  const pronWord = dPron.querySelector('.pron-word');
  const pronGuide = dPron.querySelector('.pron-guide');
  const otherBtn = dPron.querySelector('.say');
  pronLead.textContent = t.pronLead;
  pronWord.textContent = a.name[lang];
  pronGuide.textContent = a.pron[lang];
  const hasArabic = !!findVoice('ar');
  const otherLabel = hasArabic ? t.arabicListen : t.listen(a.name[lang]);
  otherBtn.setAttribute('aria-label', otherLabel);
  otherBtn.title = otherLabel;

  dFathah.innerHTML = '<span class="fathah-lead"></span>' +
    '<span class="fathah-glyph" lang="ar" dir="rtl"></span>' +
    '<span class="fathah-arrow" aria-hidden="true">→</span>' +
    '<strong class="fathah-sound"></strong>' +
    `<button class="say say-sm" type="button">${SAY_SVG}</button>`;
  const fLead = dFathah.querySelector('.fathah-lead');
  const fGlyph = dFathah.querySelector('.fathah-glyph');
  const fSound = dFathah.querySelector('.fathah-sound');
  const fBtn = dFathah.querySelector('.say');
  fLead.textContent = t.fathahLead;
  fGlyph.textContent = a.fathahAr;
  fSound.textContent = a.fathah;
  const fLabel = hasArabic ? t.fathahListen : t.fathahListenSound(a.fathah);
  fBtn.setAttribute('aria-label', fLabel);
  fBtn.title = fLabel;

  dExample.innerHTML = `<span class="ex-label">${esc(t.example)}</span>` +
    `<span class="ar-word" lang="ar" dir="rtl">${esc(a.wordAr)}</span>` +
    `<strong class="latin">${esc(a.wordLatin)}</strong>` +
    `<span class="ex-other">· ${esc(a.word[lang])} · ${esc(a.word[other])}</span>`;
  dChips.innerHTML = `<span class="chip">${esc(t.letterNumber(openIndex + 1))}</span>` +
    `<span class="chip">${esc(t.ummiChip)}</span>`;
  dFact.textContent = t.fact(a.name[lang], openIndex + 1);

  dCount.textContent = (openIndex + 1) + ' / ' + LETTERS.length;
  dPrev.setAttribute('aria-label', t.next);
  dNext.setAttribute('aria-label', t.prev);
  dClose.setAttribute('aria-label', t.close);
  dGlyphBtn.setAttribute('aria-label', t.tapSurprise);
  sheetEl.scrollTop = 0;
}

function step(dir) {
  if (openIndex < 0 || !LETTERS.length) return;
  openIndex = (openIndex + dir + LETTERS.length) % LETTERS.length;
  renderDetail();
}

/* ---------------------------------------------------------- */
/* 8. INTERAKSI                                               */
/* ---------------------------------------------------------- */
gridEl.addEventListener('click', (e) => {
  const card = e.target.closest('.letter');
  if (!card) return;
  openDetail(Number(card.dataset.index), card);
});

dSayMain.addEventListener('click', () => {
  const a = LETTERS[openIndex];
  if (!a) return;
  playRecording(ummiMode === 'fathah' ? 'fathah' : 'huruf', openIndex, dSayMain);
});

dPron.addEventListener('click', (e) => {
  const btn = e.target.closest('.say');
  if (!btn) return;
  const a = LETTERS[openIndex];
  if (!a) return;
  playRecording('huruf', openIndex, btn);
});

dFathah.addEventListener('click', (e) => {
  const btn = e.target.closest('.say');
  if (!btn) return;
  const a = LETTERS[openIndex];
  if (!a) return;
  playRecording('fathah', openIndex, btn);
});

dClose.addEventListener('click', () => {
  if (ghostClick()) return;
  closeDetail();
});
/* Urutan RTL: huruf berikutnya ada di kiri. */
dPrev.addEventListener('click', () => {
  if (ghostClick()) return;
  step(1);
});
dNext.addEventListener('click', () => {
  if (ghostClick()) return;
  step(-1);
});

dGlyphBtn.addEventListener('click', () => {
  if (suppressGlyphClick) {
    suppressGlyphClick = false;
    return;
  }
  if (ghostClick()) return;
  dGlyphBtn.classList.remove('tapped');
  void dGlyphBtn.offsetWidth;
  dGlyphBtn.classList.add('tapped');
});
dGlyph.addEventListener('animationend', () => dGlyphBtn.classList.remove('tapped'));

detailEl.addEventListener('click', (e) => {
  if (e.target !== detailEl) return;
  if (ghostClick()) return;
  closeDetail();
});

/* ---------------------------------------------------------- */
/* 9. GESER & KEYBOARD                                        */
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
    suppressGlyphClick = true;
    setTimeout(() => { suppressGlyphClick = false; }, 60);
  }
  if (dt < 800 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    step(dx < 0 ? 1 : -1);
  }
});

sheetEl.addEventListener('pointercancel', () => { swipe = null; });

detailEl.addEventListener('touchmove', (e) => {
  if (!e.target.closest('.sheet')) e.preventDefault();
}, { passive: false });

window.addEventListener('keydown', (e) => {
  if (detailEl.hidden) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeDetail();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    step(1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    step(-1);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSpeech();
});

/* ---------------------------------------------------------- */
/* 10. TEMA & BAHASA: TOMBOL                                   */
/* ---------------------------------------------------------- */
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

for (const b of modeBtns) {
  b.addEventListener('click', () => {
    if (b.dataset.mode === ummiMode) return;
    ummiMode = b.dataset.mode === 'fathah' ? 'fathah' : 'huruf';
    updateModeUI();
    renderGrid();
    if (!detailEl.hidden) renderDetail();
  });
}

/* ---------------------------------------------------------- */
/* 11. MULAI                                                  */
/* ---------------------------------------------------------- */
applyLang();
