/* Hewan & Rumahnya — Little Lab
   Jelajahi 4 habitat (hutan, laut, padang rumput, kutub) dan
   tebak rumah hewan. Tanpa skor, tanpa benar/salah.
   Foto hewan dipakai ulang dari ../hewan/img/ (kredit di hewan/README),
   kecuali beruang kutub + anjing laut di img/. Latar habitat foto
   asli di img/<habitat>.jpg (kredit di README). */
'use strict';

const HABITATS = [
  { id: 'hutan', name: { id: 'Hutan', en: 'Forest' }, place: { id: 'di hutan', en: 'in the forest' } },
  { id: 'laut', name: { id: 'Laut', en: 'Ocean' }, place: { id: 'di laut', en: 'in the ocean' } },
  { id: 'padang', name: { id: 'Padang Rumput', en: 'Grassland' }, place: { id: 'di padang rumput', en: 'in the grassland' } },
  { id: 'kutub', name: { id: 'Kutub', en: 'Polar' }, place: { id: 'di kutub', en: 'in the polar snow' } },
];

/* photo: nama file di ../hewan/img/ kecuali diawali 'img/' (folder sendiri) */
const ANIMALS = [
  { id: 'orangutan', hab: 'hutan', photo: 'orangutan.jpg', name: { id: 'Orangutan', en: 'Orangutan' }, pron: { id: 'oh-rahng-oo-tahn', en: 'uh-RANG-uh-tan' } },
  { id: 'harimau', hab: 'hutan', photo: 'harimau.jpg', name: { id: 'Harimau', en: 'Tiger' }, pron: { id: 'hah-ree-mow', en: 'TY-ger' } },
  { id: 'monyet', hab: 'hutan', photo: 'monyet.jpg', name: { id: 'Monyet', en: 'Monkey' }, pron: { id: 'mohn-yet', en: 'MUNG-kee' } },
  { id: 'burung-hantu', hab: 'hutan', photo: 'burung-hantu.jpg', name: { id: 'Burung Hantu', en: 'Owl' }, pron: { id: 'boo-roong hahn-too', en: 'owl' } },
  { id: 'kupu-kupu', hab: 'hutan', photo: 'kupu-kupu.jpg', name: { id: 'Kupu-kupu', en: 'Butterfly' }, pron: { id: 'koo-poo koo-poo', en: 'BUT-er-fly' } },
  { id: 'panda', hab: 'hutan', photo: 'panda.jpg', name: { id: 'Panda', en: 'Panda' }, pron: { id: 'pahn-dah', en: 'PAN-duh' } },

  { id: 'paus', hab: 'laut', photo: 'paus.jpg', name: { id: 'Paus', en: 'Whale' }, pron: { id: 'powss', en: 'wayl' } },
  { id: 'lumba-lumba', hab: 'laut', photo: 'lumba-lumba.jpg', name: { id: 'Lumba-lumba', en: 'Dolphin' }, pron: { id: 'loom-bah loom-bah', en: 'DOL-fin' } },
  { id: 'hiu', hab: 'laut', photo: 'hiu.jpg', name: { id: 'Hiu', en: 'Shark' }, pron: { id: 'hee-oo', en: 'shark' } },
  { id: 'penyu', hab: 'laut', photo: 'penyu.jpg', name: { id: 'Penyu', en: 'Sea Turtle' }, pron: { id: 'peh-nyoo', en: 'see TUR-tul' } },
  { id: 'gurita', hab: 'laut', photo: 'gurita.jpg', name: { id: 'Gurita', en: 'Octopus' }, pron: { id: 'goo-ree-tah', en: 'OK-tuh-pus' } },
  { id: 'bintang-laut', hab: 'laut', photo: 'bintang-laut.jpg', name: { id: 'Bintang Laut', en: 'Starfish' }, pron: { id: 'bin-tahng lowt', en: 'STAR-fish' } },

  { id: 'singa', hab: 'padang', photo: 'singa.jpg', name: { id: 'Singa', en: 'Lion' }, pron: { id: 'sing-ah', en: 'LY-un' } },
  { id: 'zebra', hab: 'padang', photo: 'zebra.jpg', name: { id: 'Zebra', en: 'Zebra' }, pron: { id: 'zeh-brah', en: 'ZEE-bruh' } },
  { id: 'jerapah', hab: 'padang', photo: 'jerapah.jpg', name: { id: 'Jerapah', en: 'Giraffe' }, pron: { id: 'jeh-rah-pah', en: 'juh-RAF' } },
  { id: 'gajah', hab: 'padang', photo: 'gajah.jpg', name: { id: 'Gajah', en: 'Elephant' }, pron: { id: 'gah-jah', en: 'EL-uh-funt' } },
  { id: 'kangguru', hab: 'padang', photo: 'kanguru.jpg', name: { id: 'Kangguru', en: 'Kangaroo' }, pron: { id: 'kahng-goo-roo', en: 'kang-guh-ROO' } },
  { id: 'rusa', hab: 'padang', photo: 'rusa.jpg', name: { id: 'Rusa', en: 'Deer' }, pron: { id: 'roo-sah', en: 'deer' } },

  { id: 'penguin', hab: 'kutub', photo: 'penguin.jpg', name: { id: 'Penguin', en: 'Penguin' }, pron: { id: 'peng-gween', en: 'PENG-gwin' } },
  { id: 'beruang-kutub', hab: 'kutub', photo: 'img/beruang-kutub.jpg', name: { id: 'Beruang Kutub', en: 'Polar Bear' }, pron: { id: 'beh-roo-ahng koo-toob', en: 'POH-ler bair' } },
  { id: 'anjing-laut', hab: 'kutub', photo: 'img/anjing-laut.jpg', name: { id: 'Anjing Laut', en: 'Seal' }, pron: { id: 'ahn-jing lowt', en: 'seel' } },
];

const UI = {
  id: {
    brand: 'Hewan & Rumahnya', lead: 'Setiap hewan punya rumah. Yuk, jelajahi!',
    tabExplore: 'Jelajah', tabGuess: 'Tebak Rumahnya',
    guessQ: 'Di mana rumahnya?', next: 'Hewan Berikutnya', listen: 'Dengar',
    lives: (a, h) => a + ' tinggal ' + h + '.',
    right: (a, h) => 'Betul! ' + a + ' tinggal ' + h + '.',
    wrong: (a, h) => 'Hmm, ' + a.toLowerCase() + ' tinggalnya ' + h + '.',
    parentsTitle: 'Untuk orang tua',
    parentsText: 'Habitat adalah rumah hewan — tempat ia makan, tidur, dan berlindung. Ajak anak menyebutkan hewan di sekitar rumah dan menebak di mana rumahnya: burung di pohon, ikan di air, kucing di rumah kita.',
    themeLight: 'Ganti ke mode terang', themeDark: 'Ganti ke mode gelap',
  },
  en: {
    brand: 'Animal Homes', lead: 'Every animal has a home. Let’s explore!',
    tabExplore: 'Explore', tabGuess: 'Guess the Home',
    guessQ: 'Where does it live?', next: 'Next Animal', listen: 'Listen',
    lives: (a, h) => 'The ' + a.toLowerCase() + ' lives ' + h + '.',
    right: (a, h) => 'That’s right! The ' + a.toLowerCase() + ' lives ' + h + '.',
    wrong: (a, h) => 'Hmm, the ' + a.toLowerCase() + ' lives ' + h + '.',
    parentsTitle: 'For grown-ups',
    parentsText: 'A habitat is an animal’s home — where it eats, sleeps, and stays safe. Ask your child to name animals around your home and guess where they live: a bird in a tree, a fish in water, a cat in our house.',
    themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode',
  },
};

let lang = document.documentElement.lang === 'id' ? 'id' : 'en';
let mode = 'explore';
let currentHab = 'hutan';
let selected = null;
let guessAnimal = null;
let guessDone = false;
let lastSentence = '';

const $ = (id) => document.getElementById(id);
const T = () => UI[lang];
const habById = (id) => HABITATS.find((h) => h.id === id);
const photoSrc = (a) => 'https://cdn.littlelab.my.id/hewan/img/' + a.photo.replace(/^img\//, '');

function speak(text) {
  lastSentence = text;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'id-ID';
    u.rate = 0.85; u.pitch = 1.1;
    for (const v of window.speechSynthesis.getVoices()) {
      if (v.lang && v.lang.toLowerCase().indexOf(u.lang.slice(0, 2)) === 0) { u.voice = v; break; }
    }
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch (e) { /* suara tidak tersedia */ }
}

function habButtons(container, onTap) {
  container.innerHTML = '';
  for (const h of HABITATS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hab-btn';
    b.dataset.hab = h.id;
    b.innerHTML = '<img class="hab-thumb" src="img/' + h.id + '.jpg" alt="" loading="lazy" /><span>' + h.name[lang] + '</span>';
    b.addEventListener('click', () => onTap(h.id, b));
    container.appendChild(b);
  }
}

function renderExplore() {
  habButtons($('habRowExplore'), (id) => { currentHab = id; selected = null; renderExplore(); });
  for (const b of $('habRowExplore').children) b.classList.toggle('on', b.dataset.hab === currentHab);
  $('sceneImg').src = 'img/' + currentHab + '.jpg';
  $('sceneImg').alt = habById(currentHab).name[lang];
  $('sceneLabel').textContent = habById(currentHab).name[lang];
  const grid = $('animalGrid');
  grid.innerHTML = '';
  for (const a of ANIMALS.filter((x) => x.hab === currentHab)) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'animal-card' + (selected === a.id ? ' on' : '');
    card.innerHTML = '<img src="' + photoSrc(a) + '" alt="' + a.name[lang] + '" loading="lazy" /><span>' + a.name[lang] + '</span>';
    card.addEventListener('click', () => selectAnimal(a));
    grid.appendChild(card);
  }
  $('explorePanel').hidden = !selected;
}

function selectAnimal(a) {
  selected = a.id;
  renderExplore();
  const other = lang === 'en' ? 'id' : 'en';
  $('animalName').textContent = a.name[lang];
  $('animalOther').textContent = a.name[other] + ' · ' + a.pron[lang];
  const s = T().lives(a.name[lang], habById(a.hab).place[lang]);
  $('animalSentence').textContent = s;
  speak(s);
}

function newGuess() {
  let next;
  do { next = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]; }
  while (guessAnimal && next.id === guessAnimal.id);
  guessAnimal = next;
  guessDone = false;
  $('guessImg').src = photoSrc(next);
  $('guessImg').alt = next.name[lang];
  $('guessName').textContent = next.name[lang];
  $('guessResult').textContent = '';
  $('guessPhoto').classList.remove('jump');
  habButtons($('habRowGuess'), guessTap);
}

function guessTap(id, btn) {
  if (guessDone) return;
  const a = guessAnimal;
  const place = habById(a.hab).place[lang];
  if (id === a.hab) {
    guessDone = true;
    btn.classList.add('on');
    const s = T().right(a.name[lang], place);
    $('guessResult').textContent = s;
    const photo = $('guessPhoto');
    photo.classList.remove('jump'); void photo.offsetWidth; photo.classList.add('jump');
    speak(s);
  } else {
    const s = T().wrong(a.name[lang], place);
    $('guessResult').textContent = s;
    for (const b of $('habRowGuess').children) {
      if (b.dataset.hab === a.hab) {
        b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
      }
    }
    speak(s);
  }
}

function setMode(m) {
  mode = m;
  $('tabExplore').classList.toggle('on', m === 'explore');
  $('tabGuess').classList.toggle('on', m === 'guess');
  $('tabExplore').setAttribute('aria-selected', m === 'explore');
  $('tabGuess').setAttribute('aria-selected', m === 'guess');
  $('exploreView').hidden = m !== 'explore';
  $('guessView').hidden = m !== 'guess';
  if (m === 'guess' && !guessAnimal) newGuess();
}

function applyLang() {
  document.documentElement.lang = lang;
  $('brandText').textContent = T().brand;
  $('lead').textContent = T().lead;
  $('tabExplore').textContent = T().tabExplore;
  $('tabGuess').textContent = T().tabGuess;
  $('guessQ').textContent = T().guessQ;
  $('btnNext').textContent = T().next;
  $('btnSpeak').setAttribute('aria-label', T().listen);
  $('parentsTitle').textContent = T().parentsTitle;
  $('parentsText').textContent = T().parentsText;
  for (const b of document.querySelectorAll('.lang-btn')) {
    const on = b.dataset.lang === lang;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
  }
  updateThemeLabel();
  renderExplore();
  if (selected) {
    const a = ANIMALS.find((x) => x.id === selected);
    const other = lang === 'en' ? 'id' : 'en';
    $('animalName').textContent = a.name[lang];
    $('animalOther').textContent = a.name[other] + ' · ' + a.pron[lang];
    $('animalSentence').textContent = T().lives(a.name[lang], habById(a.hab).place[lang]);
  }
  if (guessAnimal) {
    $('guessName').textContent = guessAnimal.name[lang];
    $('guessImg').alt = guessAnimal.name[lang];
    habButtons($('habRowGuess'), guessTap);
    if (guessDone) {
      $('guessResult').textContent = T().right(guessAnimal.name[lang], habById(guessAnimal.hab).place[lang]);
      for (const b of $('habRowGuess').children) b.classList.toggle('on', b.dataset.hab === guessAnimal.hab);
    }
  }
}

function updateThemeLabel() {
  const light = document.documentElement.dataset.theme === 'light';
  $('btnTheme').setAttribute('aria-label', light ? T().themeDark : T().themeLight);
  $('btnTheme').title = light ? T().themeDark : T().themeLight;
}

$('btnTheme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('littlelab.theme', next); } catch (e) {}
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', next === 'light' ? '#f7f3ea' : '#05081a');
  updateThemeLabel();
});
for (const b of document.querySelectorAll('.lang-btn')) {
  b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
    applyLang();
  });
}
$('tabExplore').addEventListener('click', () => setMode('explore'));
$('tabGuess').addEventListener('click', () => setMode('guess'));
$('btnNext').addEventListener('click', newGuess);
$('btnSpeak').addEventListener('click', () => { if (lastSentence) speak(lastSentence); });

applyLang();
