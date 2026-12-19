/* ============================================================
   Alfabet A–Z · Little Lab
   Halaman terpisah untuk 26 huruf alfabet.

   - Ketuk kartu -> huruf besar, nama, cara baca, contoh.
   - Tombol speaker memakai voice bawaan perangkat.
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
  { glyph: 'A', lower: 'a', say: { id: 'a', en: 'ay' }, pron: { en: 'ei', id: 'ah' }, word: { id: 'Apel', en: 'Apple' }, vowel: true },
  { glyph: 'B', lower: 'b', say: { id: 'be', en: 'bee' }, pron: { en: 'bi', id: 'bay' }, word: { id: 'Bola', en: 'Ball' } },
  { glyph: 'C', lower: 'c', say: { id: 'ce', en: 'see' }, pron: { en: 'si', id: 'chay' }, word: { id: 'Ceri', en: 'Cherry' } },
  { glyph: 'D', lower: 'd', say: { id: 'de', en: 'dee' }, pron: { en: 'di', id: 'day' }, word: { id: 'Donat', en: 'Donut' } },
  { glyph: 'E', lower: 'e', say: { id: 'e', en: 'ee' }, pron: { en: 'i', id: 'ay' }, word: { id: 'Elang', en: 'Eagle' }, vowel: true },
  { glyph: 'F', lower: 'f', say: { id: 'ef', en: 'ef' }, pron: { en: 'ef', id: 'eff' }, word: { id: 'Flamingo', en: 'Flamingo' } },
  { glyph: 'G', lower: 'g', say: { id: 'ge', en: 'jee' }, pron: { en: 'ji', id: 'gay' }, word: { id: 'Gitar', en: 'Guitar' } },
  { glyph: 'H', lower: 'h', say: { id: 'ha', en: 'aitch' }, pron: { en: 'eich', id: 'hah' }, word: { id: 'Hati', en: 'Heart' } },
  { glyph: 'I', lower: 'i', say: { id: 'i', en: 'eye' }, pron: { en: 'ai', id: 'ee' }, word: { id: 'Iguana', en: 'Iguana' }, vowel: true },
  { glyph: 'J', lower: 'j', say: { id: 'je', en: 'jay' }, pron: { en: 'jei', id: 'jay' }, word: { id: 'Jaket', en: 'Jacket' } },
  { glyph: 'K', lower: 'k', say: { id: 'ka', en: 'kay' }, pron: { en: 'kei', id: 'kah' }, word: { id: 'Koala', en: 'Koala' } },
  { glyph: 'L', lower: 'l', say: { id: 'el', en: 'el' }, pron: { en: 'el', id: 'ell' }, word: { id: 'Lampu', en: 'Lamp' } },
  { glyph: 'M', lower: 'm', say: { id: 'em', en: 'em' }, pron: { en: 'em', id: 'em' }, word: { id: 'Monyet', en: 'Monkey' } },
  { glyph: 'N', lower: 'n', say: { id: 'en', en: 'en' }, pron: { en: 'en', id: 'en' }, word: { id: 'Nugget', en: 'Nugget' } },
  { glyph: 'O', lower: 'o', say: { id: 'o', en: 'oh' }, pron: { en: 'ou', id: 'oh' }, word: { id: 'Oranye', en: 'Orange' }, vowel: true },
  { glyph: 'P', lower: 'p', say: { id: 'pe', en: 'pee' }, pron: { en: 'pi', id: 'pay' }, word: { id: 'Pensil', en: 'Pencil' } },
  { glyph: 'Q', lower: 'q', say: { id: 'ki', en: 'cue' }, pron: { en: 'kyu', id: 'kee' }, word: { id: 'Quran', en: 'Quran' } },
  { glyph: 'R', lower: 'r', say: { id: 'er', en: 'ar' }, pron: { en: 'ar', id: 'air' }, word: { id: 'Robot', en: 'Robot' } },
  { glyph: 'S', lower: 's', say: { id: 'es', en: 'ess' }, pron: { en: 'es', id: 'ess' }, word: { id: 'Sepatu', en: 'Shoe' } },
  { glyph: 'T', lower: 't', say: { id: 'te', en: 'tee' }, pron: { en: 'ti', id: 'tay' }, word: { id: 'Tomat', en: 'Tomato' } },
  { glyph: 'U', lower: 'u', say: { id: 'u', en: 'you' }, pron: { en: 'yu', id: 'oo' }, word: { id: 'Unicorn', en: 'Unicorn' }, vowel: true },
  { glyph: 'V', lower: 'v', say: { id: 've', en: 'vee' }, pron: { en: 'vi', id: 'fay' }, word: { id: 'Vas', en: 'Vase' } },
  { glyph: 'W', lower: 'w', say: { id: 'we', en: 'double you' }, pron: { en: 'dabel-yu', id: 'way' }, word: { id: 'Wafel', en: 'Waffle' } },
  { glyph: 'X', lower: 'x', say: { id: 'eks', en: 'ex' }, pron: { en: 'eks', id: 'eks' }, word: { id: 'Xilofon', en: 'Xylophone' } },
  { glyph: 'Y', lower: 'y', say: { id: 'ye', en: 'why' }, pron: { en: 'wai', id: 'yay' }, word: { id: 'Yoyo', en: 'Yo-yo' } },
  { glyph: 'Z', lower: 'z', say: { id: 'zet', en: 'zee' }, pron: { en: 'zi', id: 'zet' }, word: { id: 'Zebra', en: 'Zebra' } },
];

/* ---------------------------------------------------------- */
/* 2. TEKS UI                                                 */
/* ---------------------------------------------------------- */
const TEXT = {
  id: {
    docTitle: 'Alfabet A–Z · Little Lab',
    metaDesc: 'Alfabet A–Z · kenali 26 huruf alfabet. Ketuk huruf untuk melihat bentuk, nama, cara baca, contoh kata, dan mendengar suaranya. Mode terang/gelap dan bahasa Indonesia/English. Tanpa iklan dan tanpa akun. Dibuat untuk Besta.',
    brand: 'Alfabet A–Z',
    lead: 'Ketuk huruf untuk melihat bentuk dan namanya.',
    gridLabel: 'Huruf A–Z',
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
    letterNumber: (n) => `Huruf ke-${n}`,
    listen: (name) => `Dengarkan ${name}`,
    kind: { vowel: 'Vokal', consonant: 'Konsonan' },
    card: (glyph, example) => `Huruf ${glyph}, contoh ${example}`,
    fact: (glyph, n) => `Huruf ${glyph} adalah huruf ke-${n}.`,
  },
  en: {
    docTitle: 'Alphabet A–Z · Little Lab',
    metaDesc: 'Alphabet A–Z · learn the 26 alphabet letters. Tap a letter to see its shape, name, pronunciation, example word, and hear it. Light/dark mode and Indonesian/English. No ads and no account. Made for Besta.',
    brand: 'Alphabet A–Z',
    lead: 'Tap a letter to see its shape and name.',
    gridLabel: 'A–Z letters',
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
    letterNumber: (n) => `Letter ${n}`,
    listen: (name) => `Listen to ${name}`,
    kind: { vowel: 'Vowel', consonant: 'Consonant' },
    card: (glyph, example) => `Letter ${glyph}, example ${example}`,
    fact: (glyph, n) => `${glyph} is letter number ${n}.`,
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
const i18nEls = Array.from(document.querySelectorAll('[data-i18n]'));
const i18nAria = Array.from(document.querySelectorAll('[data-i18n-aria]'));

const detailEl = document.getElementById('detail');
const sheetEl = document.getElementById('sheet');
const dGlyphBtn = document.getElementById('dGlyphBtn');
const dGlyphArt = document.getElementById('dGlyphArt');
const dGlyph = document.getElementById('dGlyph');
const dNameText = document.getElementById('dNameText');
const dEn = document.getElementById('dEn');
const dSayMain = document.getElementById('dSayMain');
const dPron = document.getElementById('dPron');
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

  dClose.setAttribute('aria-label', t.close);
  dPrev.setAttribute('aria-label', t.prev);
  dNext.setAttribute('aria-label', t.next);
  dGlyphBtn.setAttribute('aria-label', t.tapSurprise);

  renderGrid();
  if (!detailEl.hidden) renderDetail();
  applyTheme();
}

/* ---------------------------------------------------------- */
/* 5. SUARA (Web Speech API)                                  */
/* ---------------------------------------------------------- */
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const BCP47 = { id: 'id-ID', en: 'en-US' };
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

/* ---------------------------------------------------------- */
/* 6. GRID                                                    */
/* ---------------------------------------------------------- */
function artMarkup(a) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">` +
    `<use href="#art-${a.lower}"></use></svg>`;
}

function hueFor(index) {
  return Math.round((index * 360) / LETTERS.length);
}

function renderGrid() {
  const t = T();
  gridEl.innerHTML = LETTERS.map((a, i) => {
    const label = t.card(a.glyph, a.word[lang]);
    return `
      <button class="letter" type="button" data-index="${i}" style="--h:${hueFor(i)}" aria-label="${esc(label)}">
        <span class="art" aria-hidden="true">${artMarkup(a)}</span>
        <span class="letters"><span class="glyph">${esc(a.glyph)}</span><span class="nm">${esc(a.lower)}</span></span>
        <span class="ex">${esc(a.word[lang])}</span>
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

  dGlyph.textContent = a.glyph;
  dGlyph.classList.remove('arabic');
  dGlyph.setAttribute('lang', lang);
  dGlyph.setAttribute('dir', 'ltr');
  dGlyphArt.innerHTML = artMarkup(a);
  sheetEl.style.setProperty('--h', String(hueFor(openIndex)));

  dNameText.textContent = a.glyph;
  dEn.textContent = '(' + a.lower + ')';

  const mainLabel = t.listen(a.glyph);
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
  pronWord.textContent = other === 'en' ? a.glyph : a.say[other];
  pronGuide.textContent = a.pron[other];
  const otherLabel = t.listen(other === 'en' ? a.glyph : a.say[other]);
  otherBtn.setAttribute('aria-label', otherLabel);
  otherBtn.title = otherLabel;

  dExample.innerHTML = `<span class="ex-label">${esc(t.example)}</span>` +
    `<strong>${esc(a.word[lang])}</strong>` +
    `<button class="say say-sm" type="button" data-word-lang="${lang}" aria-label="${esc(t.listen(a.word[lang]))}" title="${esc(t.listen(a.word[lang]))}">${SAY_SVG}</button>` +
    `<span class="ex-other">· ${esc(a.word[other])}</span>` +
    `<button class="say say-sm" type="button" data-word-lang="${other}" aria-label="${esc(t.listen(a.word[other]))}" title="${esc(t.listen(a.word[other]))}">${SAY_SVG}</button>`;
  dChips.innerHTML = `<span class="chip">${esc(a.vowel ? t.kind.vowel : t.kind.consonant)}</span>` +
    `<span class="chip">${esc(t.letterNumber(openIndex + 1))}</span>`;
  dFact.textContent = t.fact(a.glyph, openIndex + 1);

  dCount.textContent = (openIndex + 1) + ' / ' + LETTERS.length;
  dPrev.setAttribute('aria-label', t.prev);
  dNext.setAttribute('aria-label', t.next);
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
  speakText(a.say[lang], lang, dSayMain);
});

dPron.addEventListener('click', (e) => {
  const btn = e.target.closest('.say');
  if (!btn) return;
  const a = LETTERS[openIndex];
  if (!a) return;
  const other = otherLang();
  speakText(a.say[other], other, btn);
});

dExample.addEventListener('click', (e) => {
  const btn = e.target.closest('.say');
  if (!btn) return;
  const a = LETTERS[openIndex];
  if (!a) return;
  const code = btn.dataset.wordLang || lang;
  speakText(a.word[code], code, btn);
});

dClose.addEventListener('click', () => {
  if (ghostClick()) return;
  closeDetail();
});
dPrev.addEventListener('click', () => {
  if (ghostClick()) return;
  step(-1);
});
dNext.addEventListener('click', () => {
  if (ghostClick()) return;
  step(1);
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
    step(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    step(1);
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

/* ---------------------------------------------------------- */
/* 11. MULAI                                                  */
/* ---------------------------------------------------------- */
applyLang();
