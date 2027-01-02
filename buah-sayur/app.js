/* ============================================================
   Mengenal Buah & Sayur · Little Lab
   Template Mengenal Hewan:
   - Foto CDN cdn.littlelab.my.id/buah-sayur/img/ dengan ilustrasi
     SVG cadangan bila foto gagal dimuat.
   - 3 tab: Semua, Buah, Sayur (20 item).
   - Mode Jelajah dan Bayangan.
   - Detail: foto besar, nama ID/EN, cara baca, chip info, fakta,
     panah, geser, keyboard, dan kejutan bintang/hati/daun.
   - Suara pengucapan memakai suara bawaan perangkat (Web Speech API).
   - Tema terang/gelap dan bahasa Indonesia/English tersimpan di
     localStorage ('littlelab.theme', 'littlelab.lang').

   Tanpa file audio, tanpa library, tanpa akun, tanpa skor.
   ============================================================ */
'use strict';

/* ---------------------------------------------------------- */
/* 1. DATA                                                    */
/*    id    : nama file foto di CDN dan id internal           */
/*    group : 'buah' | 'sayur'                                */
/*    art   : simbol <use> ilustrasi SVG cadangan             */
/*    name  : nama Indonesia (id) dan Inggris (en)            */
/*    info  : dua chip kecil per bahasa ([ikon, teks])        */
/*    fact  : satu fakta singkat per bahasa                   */
/*    pron  : cara baca nama bahasa lain                      */
/* ---------------------------------------------------------- */

const GROUP_ICONS = {
  semua:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M3.5 10h17l-1.5 8.2a2 2 0 0 1-2 1.6H7a2 2 0 0 1-2-1.6Z" fill="#ffcf5c" stroke="#a85f00" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M7.5 10c0-3.5 2-6 4.5-6s4.5 2.5 4.5 6" fill="none" stroke="#a85f00" stroke-width="1.4" stroke-linecap="round"/>' +
    '<circle cx="9.2" cy="13.4" r="2.2" fill="#ef4444"/>' +
    '<path d="M15 16c-1-1.8-.6-3.7.5-5 1.3 1.3 1.6 3.3.5 5Z" fill="#fb923c"/>' +
    '</svg>',
  buah:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 7.6c-1.4-1.3-4-1.2-5.3 1-1.5 2.5-.2 6.8 2.9 8.6 1 .6 2 .5 2.4.2.4.3 1.4.4 2.4-.2 3.1-1.8 4.4-6.1 2.9-8.6-1.3-2.2-3.9-2.3-5.3-1Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>' +
    '<path d="M12 7.6c0-2 1-3.5 2.7-4.2" fill="none" stroke="#7c4a21" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M13.2 6c1.6-1.4 3.6-1 4.4-.4-.7 1.7-2.7 2.2-4.4 1.2Z" fill="#22c55e" stroke="#166534" stroke-width="1"/>' +
    '</svg>',
  sayur:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M14.8 8.2c1.5-1.1 2.7-2.7 3.2-4.5-2 .2-3.8 1.1-5 2.5" fill="#22c55e" stroke="#166534" stroke-width="1"/>' +
    '<path d="M14.2 9c-1.8-.1-3.5.6-4.7 2l-4 8.2c-.4.8.4 1.6 1.2 1.2l8.4-4.2c1.5-1.2 2.2-3 2-4.8l4-4.2-4.1-.2Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M10.5 12.8c.7.3 1.3.8 1.7 1.5M8.6 15.6c.6.3 1.2.8 1.5 1.4" fill="none" stroke="#fed7aa" stroke-width="1.3" stroke-linecap="round"/>' +
    '</svg>',
};

const GROUPS = [
  {
    id: 'semua',
    icon: GROUP_ICONS.semua,
    name: { id: 'Semua', en: 'All' },
    label: { id: 'Semua buah & sayur', en: 'All fruits & vegetables' },
  },
  {
    id: 'buah',
    icon: GROUP_ICONS.buah,
    name: { id: 'Buah', en: 'Fruits' },
    label: { id: 'Buah', en: 'Fruit' },
  },
  {
    id: 'sayur',
    icon: GROUP_ICONS.sayur,
    name: { id: 'Sayur', en: 'Vegetables' },
    label: { id: 'Sayur', en: 'Vegetable' },
  },
];

const ITEMS = [
  /* --- buah --- */
  {
    id: 'apel', group: 'buah', art: 'art-apel',
    name: { id: 'Apel', en: 'Apple' },
    pron: { id: 'a-pel', en: 'AP-uhl' },
    info: {
      id: [['tree', 'Tumbuh di pohon'], ['sparkle', 'Manis dan renyah']],
      en: [['tree', 'Grows on a tree'], ['sparkle', 'Sweet and crunchy']],
    },
    fact: {
      id: 'Apel bisa berwarna merah, hijau, atau kuning.',
      en: 'Apples can be red, green, or yellow.',
    },
  },
  {
    id: 'pisang', group: 'buah', art: 'art-pisang',
    name: { id: 'Pisang', en: 'Banana' },
    pron: { id: 'pi-sang', en: 'buh-NAN-uh' },
    info: {
      id: [['leaf', 'Tumbuh bergerombol'], ['sparkle', 'Kuning dan manis']],
      en: [['leaf', 'Grows in bunches'], ['sparkle', 'Yellow and sweet']],
    },
    fact: {
      id: 'Pisang tumbuh bergerombol di tanaman pisang.',
      en: 'Bananas grow in bunches on a banana plant.',
    },
  },
  {
    id: 'jeruk', group: 'buah', art: 'art-jeruk',
    name: { id: 'Jeruk', en: 'Orange' },
    pron: { id: 'je-ruk', en: 'OR-inj' },
    info: {
      id: [['tree', 'Tumbuh di pohon'], ['drop', 'Banyak airnya']],
      en: [['tree', 'Grows on a tree'], ['drop', 'Full of juice']],
    },
    fact: {
      id: 'Jeruk punya banyak kantong air kecil di dalamnya.',
      en: 'An orange has many tiny juice pockets inside.',
    },
  },
  {
    id: 'mangga', group: 'buah', art: 'art-mangga',
    name: { id: 'Mangga', en: 'Mango' },
    pron: { id: 'mang-ga', en: 'MANG-goh' },
    info: {
      id: [['tree', 'Tumbuh di pohon'], ['sparkle', 'Manis dan harum']],
      en: [['tree', 'Grows on a tree'], ['sparkle', 'Sweet and fragrant']],
    },
    fact: {
      id: 'Mangga bisa berwarna hijau, kuning, atau oranye.',
      en: 'Mangoes can be green, yellow, or orange.',
    },
  },
  {
    id: 'semangka', group: 'buah', art: 'art-semangka',
    name: { id: 'Semangka', en: 'Watermelon' },
    pron: { id: 'se-mang-ka', en: 'WAW-ter-mel-un' },
    info: {
      id: [['vine', 'Merambat di tanah'], ['drop', 'Banyak airnya']],
      en: [['vine', 'Grows on a vine'], ['drop', 'Full of water']],
    },
    fact: {
      id: 'Semangka banyak airnya dan punya biji kecil.',
      en: 'Watermelon is full of water and has tiny seeds.',
    },
  },
  {
    id: 'stroberi', group: 'buah', art: 'art-stroberi',
    name: { id: 'Stroberi', en: 'Strawberry' },
    pron: { id: 'stro-be-ri', en: 'STRAW-beh-ree' },
    info: {
      id: [['ground', 'Tumbuh dekat tanah'], ['seed', 'Biji di luar']],
      en: [['ground', 'Grows close to the ground'], ['seed', 'Seeds on the outside']],
    },
    fact: {
      id: 'Biji stroberi tumbuh di bagian luar buahnya.',
      en: 'Strawberry seeds grow on the outside of the fruit.',
    },
  },
  {
    id: 'nanas', group: 'buah', art: 'art-nanas',
    name: { id: 'Nanas', en: 'Pineapple' },
    pron: { id: 'na-nas', en: 'PINE-ap-ul' },
    info: {
      id: [['leaf', 'Berdaun tajam'], ['sun', 'Suka tempat hangat']],
      en: [['leaf', 'Spiky leaves'], ['sun', 'Loves warm places']],
    },
    fact: {
      id: 'Nanas tumbuh dari tanaman berdaun tajam.',
      en: 'Pineapples grow on a plant with spiky leaves.',
    },
  },
  {
    id: 'anggur', group: 'buah', art: 'art-anggur',
    name: { id: 'Anggur', en: 'Grapes' },
    pron: { id: 'ang-gur', en: 'GRAYPS' },
    info: {
      id: [['vine', 'Tumbuh merambat'], ['sparkle', 'Manis dan berair']],
      en: [['vine', 'Grows on a vine'], ['sparkle', 'Sweet and juicy']],
    },
    fact: {
      id: 'Anggur tumbuh bergerombol di tanaman merambat.',
      en: 'Grapes grow in bunches on a vine.',
    },
  },
  {
    id: 'pepaya', group: 'buah', art: 'art-pepaya',
    name: { id: 'Pepaya', en: 'Papaya' },
    pron: { id: 'pe-pa-ya', en: 'puh-PAH-yuh' },
    info: {
      id: [['tree', 'Tumbuh di pohon'], ['seed', 'Banyak biji hitam']],
      en: [['tree', 'Grows on a tree'], ['seed', 'Many black seeds']],
    },
    fact: {
      id: 'Pepaya punya biji hitam kecil di tengahnya.',
      en: 'Papaya has small black seeds in the middle.',
    },
  },
  {
    id: 'alpukat', group: 'buah', art: 'art-alpukat',
    name: { id: 'Alpukat', en: 'Avocado' },
    pron: { id: 'al-pu-kat', en: 'av-uh-KAH-doh' },
    info: {
      id: [['tree', 'Tumbuh di pohon'], ['seed', 'Satu biji besar']],
      en: [['tree', 'Grows on a tree'], ['seed', 'One big seed']],
    },
    fact: {
      id: 'Alpukat punya daging lembut dan satu biji besar.',
      en: 'An avocado has soft flesh and one big seed.',
    },
  },

  /* --- sayur --- */
  {
    id: 'wortel', group: 'sayur', art: 'art-wortel',
    name: { id: 'Wortel', en: 'Carrot' },
    pron: { id: 'wor-tel', en: 'KAR-ut' },
    info: {
      id: [['ground', 'Tumbuh di bawah tanah'], ['sparkle', 'Renyah dan manis']],
      en: [['ground', 'Grows underground'], ['sparkle', 'Crunchy and sweet']],
    },
    fact: {
      id: 'Wortel tumbuh di bawah tanah.',
      en: 'Carrots grow under the ground.',
    },
  },
  {
    id: 'tomat', group: 'sayur', art: 'art-tomat',
    name: { id: 'Tomat', en: 'Tomato' },
    pron: { id: 'to-mat', en: 'tuh-MAY-toh' },
    info: {
      id: [['leaf', 'Tumbuh di tanaman kecil'], ['sun', 'Merah saat matang']],
      en: [['leaf', 'Grows on a small plant'], ['sun', 'Red when ripe']],
    },
    fact: {
      id: 'Tomat berubah dari hijau menjadi merah saat matang.',
      en: 'Tomatoes turn from green to red as they ripen.',
    },
  },
  {
    id: 'kentang', group: 'sayur', art: 'art-kentang',
    name: { id: 'Kentang', en: 'Potato' },
    pron: { id: 'ken-tang', en: 'puh-TAY-toh' },
    info: {
      id: [['ground', 'Tumbuh di bawah tanah'], ['pot', 'Enak dimasak']],
      en: [['ground', 'Grows underground'], ['pot', 'Good for cooking']],
    },
    fact: {
      id: 'Kentang tumbuh di bawah tanah.',
      en: 'Potatoes grow under the ground.',
    },
  },
  {
    id: 'brokoli', group: 'sayur', art: 'art-brokoli',
    name: { id: 'Brokoli', en: 'Broccoli' },
    pron: { id: 'bro-ko-li', en: 'BROK-uh-lee' },
    info: {
      id: [['tree', 'Mirip pohon kecil'], ['leaf', 'Kuntum hijau']],
      en: [['tree', 'Looks like a tiny tree'], ['leaf', 'Green florets']],
    },
    fact: {
      id: 'Brokoli punya kuntum hijau kecil yang bisa dimakan.',
      en: 'Broccoli has tiny green florets we can eat.',
    },
  },
  {
    id: 'bayam', group: 'sayur', art: 'art-bayam',
    name: { id: 'Bayam', en: 'Spinach' },
    pron: { id: 'ba-yam', en: 'SPIN-ich' },
    info: {
      id: [['leaf', 'Daun hijau'], ['pot', 'Cepat lunak dimasak']],
      en: [['leaf', 'Green leaves'], ['pot', 'Softens when cooked']],
    },
    fact: {
      id: 'Daun bayam berwarna hijau dan cepat lunak saat dimasak.',
      en: 'Spinach leaves are green and soften quickly when cooked.',
    },
  },
  {
    id: 'jagung', group: 'sayur', art: 'art-jagung',
    name: { id: 'Jagung', en: 'Corn' },
    pron: { id: 'ja-gung', en: 'KORN' },
    info: {
      id: [['seed', 'Biji berbaris rapi'], ['sun', 'Kuning saat matang']],
      en: [['seed', 'Kernels in neat rows'], ['sun', 'Yellow when ripe']],
    },
    fact: {
      id: 'Jagung punya biji kuning berbaris di tongkolnya.',
      en: 'Corn has rows of yellow kernels on a cob.',
    },
  },
  {
    id: 'labu', group: 'sayur', art: 'art-labu',
    name: { id: 'Labu kuning', en: 'Pumpkin' },
    pron: { id: 'la-bu ku-ning', en: 'PUMP-kin' },
    info: {
      id: [['vine', 'Tumbuh merambat'], ['sparkle', 'Manis dan lembut']],
      en: [['vine', 'Grows on a vine'], ['sparkle', 'Sweet and soft']],
    },
    fact: {
      id: 'Labu kuning bisa tumbuh besar dan berat.',
      en: 'A pumpkin can grow big and heavy.',
    },
  },
  {
    id: 'timun', group: 'sayur', art: 'art-timun',
    name: { id: 'Timun', en: 'Cucumber' },
    pron: { id: 'ti-mun', en: 'KYOO-kum-ber' },
    info: {
      id: [['vine', 'Merambat di tanah'], ['drop', 'Banyak airnya']],
      en: [['vine', 'Grows on a vine'], ['drop', 'Full of water']],
    },
    fact: {
      id: 'Timun banyak airnya dan terasa segar.',
      en: 'Cucumbers are full of water and taste fresh.',
    },
  },
  {
    id: 'terong', group: 'sayur', art: 'art-terong',
    name: { id: 'Terong', en: 'Eggplant' },
    pron: { id: 'te-rong', en: 'EG-plant' },
    info: {
      id: [['leaf', 'Tumbuh di tanaman kecil'], ['sun', 'Ungu saat matang']],
      en: [['leaf', 'Grows on a small plant'], ['sun', 'Purple when ripe']],
    },
    fact: {
      id: 'Terong bisa berwarna ungu, hijau, atau putih.',
      en: 'Eggplants can be purple, green, or white.',
    },
  },
  {
    id: 'kacang-panjang', group: 'sayur', art: 'art-kacang-panjang',
    name: { id: 'Kacang panjang', en: 'Long beans' },
    pron: { id: 'ka-cang pan-jang', en: 'LAWNG beenz' },
    info: {
      id: [['vine', 'Menjuntai di rambatan'], ['pot', 'Bisa dimasak']],
      en: [['vine', 'Hangs from a climbing plant'], ['pot', 'Can be cooked']],
    },
    fact: {
      id: 'Kacang panjang tumbuh menjuntai di tanaman merambat.',
      en: 'Long beans hang from climbing plants.',
    },
  },
];

/* Ikon kecil untuk chip info di kartu besar (SVG, bukan emoji). */
const CHIP_ICONS = {
  tree:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="10.8" y="14" width="2.4" height="7" rx="1" fill="#8a5a2b"/>' +
    '<circle cx="12" cy="9" r="6" fill="#54b86a"/>' +
    '<circle cx="8.6" cy="11.2" r="4.2" fill="#3f9e55"/>' +
    '<circle cx="15.4" cy="11.2" r="4.2" fill="#3f9e55"/>' +
    '</svg>',
  vine:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M3 19c5-1 7-5 9-9 1-3 4-5 8-5" fill="none" stroke="#3f9e55" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M8 15c-3-1-4-4-3-7 3 1 5 3 5 6" fill="#54b86a"/>' +
    '<path d="M14 9c1-3 4-5 7-4-1 3-3 5-6 5" fill="#54b86a"/>' +
    '</svg>',
  ground:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M3 19c2-3 5-4 9-4s7 1 9 4Z" fill="#b07a45"/>' +
    '<path d="M12 15V8" fill="none" stroke="#3f9e55" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M12 11c-3 0-5-2-5-5 3 0 5 1 5 4M12 10c2-1 4-3 4-6 2 2 2 5 0 7" fill="#54b86a"/>' +
    '</svg>',
  drop:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z" fill="#5bb8ff" stroke="#2d8ad6" stroke-width="1.5"/>' +
    '<path d="M9.5 13.5a2.7 2.7 0 0 0 2.5 2.2" fill="none" stroke="#d8f1ff" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>',
  seed:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 4c4 2 7 6 7 11a7 7 0 0 1-14 0c0-5 3-9 7-11Z" fill="#b07a45" stroke="#7c4a21" stroke-width="1.5"/>' +
    '<path d="M12 8v9" fill="none" stroke="#f5d0a9" stroke-width="1.6" stroke-linecap="round"/>' +
    '</svg>',
  sun:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4.4" fill="#ffc94f" stroke="#d99400" stroke-width="1.4"/>' +
    '<path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" stroke="#e5a100" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>',
  sparkle:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="m12 2 2.6 6.2 6.4.6-4.8 4.3 1.4 6.4L12 16.2 6.4 19.5 7.8 13.1 3 8.8l6.4-.6Z" fill="#ffd166" stroke="#d99400" stroke-width="1.3" stroke-linejoin="round"/>' +
    '</svg>',
  leaf:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14Z" fill="#54b86a" stroke="#2f8a4c" stroke-width="1.4"/>' +
    '<path d="M5.5 18.5c3-4 6-7 11-9" fill="none" stroke="#d1fae5" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>',
  pot:
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" fill="#ff9f6e" stroke="#b54a1f" stroke-width="1.5"/>' +
    '<path d="M2.8 11h18.4M9 7.8c0-1.4 1.3-1.7 1.3-3M14 7.8c0-1.4 1.3-1.7 1.3-3" fill="none" stroke="#b54a1f" stroke-width="1.6" stroke-linecap="round"/>' +
    '</svg>',
};

const GROUP_BY_ID = {};
for (const g of GROUPS) GROUP_BY_ID[g.id] = g;

const PHOTO = (item) => 'https://cdn.littlelab.my.id/buah-sayur/img/' + item.id + '.jpg';

function withArticle(name) {
  const lower = name.toLowerCase();
  if (/^(grapes|long beans|broccoli|spinach|corn)$/.test(lower)) return lower;
  return (/^[aeiou]/.test(lower) ? 'an ' : 'a ') + lower;
}

/* ---------------------------------------------------------- */
/* 2. TEKS ANTARMUKA (ID / EN)                                */
/* ---------------------------------------------------------- */
const TEXT = {
  id: {
    docTitle: 'Mengenal Buah & Sayur · Little Lab',
    metaDesc: 'Mengenal Buah & Sayur · ketuk foto buah atau sayur untuk melihat nama, cara baca, fakta singkat, dan kelompoknya. Suara ID/EN. Gratis, tanpa iklan, tanpa akun.',
    brand: 'Mengenal Buah & Sayur',
    lead: 'Ketuk buah atau sayur untuk melihat lebih dekat.',
    tabsLabel: 'Kelompok buah & sayur',
    modeLabel: 'Mode bermain',
    parentTitle: 'Untuk orang tua',
    parentNote: 'Di dapur, kita biasa membagi makanan menjadi buah dan sayur. Secara botani, tomat adalah buah dan jagung adalah biji-bijian; app ini memakai kelompok dapur agar mudah untuk anak. Ajak anak menamai, mencium, dan mencoba rasa baru dengan aman.',
    hintline: 'Geser foto atau ketuk panah untuk pindah buah atau sayur',
    close: 'Tutup',
    prev: 'Buah atau sayur sebelumnya',
    next: 'Buah atau sayur berikutnya',
    pronLead: 'Cara baca',
    listen: (n, l) => 'Dengarkan ' + n + ' dalam bahasa ' + (l === 'id' ? 'Indonesia' : 'Inggris'),
    photoAlt: (n) => 'Foto ' + n,
    photoAria: (n) => 'Foto ' + n + '. Ketuk untuk kejutan.',
    cardAria: (a, b) => a + ' (' + b + ')',
    themeToLight: 'Ganti ke mode terang',
    themeToDark: 'Ganti ke mode gelap',
    langLabel: 'Bahasa',
    modeExplore: 'Jelajah',
    modeShadow: 'Bayangan',
    shadowPrompt: 'Buah atau sayur apa ini?',
    shadowReveal: 'Lihat!',
    shadowNext: 'Berikutnya',
    shadowPhotoAria: 'Lihat buah atau sayur ini',
    shadowBetul: (n) => 'Betul! Ini ' + n.toLowerCase() + '!',
    shadowHmm: 'Hmm, coba lihat ya…',
    shadowIni: (n) => 'Ini ' + n + '!',
  },
  en: {
    docTitle: 'Fruits & Vegetables · Little Lab',
    metaDesc: 'Fruits & Vegetables · tap a fruit or vegetable photo to see its name, how to say it, a short fact, and its group. Indonesian/English pronunciation, light/dark mode, and Indonesian/English available. No ads and no account. Made for Besta.',
    brand: 'Fruits & Vegetables',
    lead: 'Tap a fruit or vegetable to take a closer look.',
    tabsLabel: 'Fruit & vegetable groups',
    modeLabel: 'Play mode',
    parentTitle: 'For grown-ups',
    parentNote: 'In the kitchen, we often group foods into fruits and vegetables. Botanically, tomato is a fruit and corn is a grain; this app uses kitchen groups to keep it simple for children. Invite your child to name, smell, and safely taste new foods.',
    hintline: 'Swipe the photo or tap the arrows to move between fruits and vegetables',
    close: 'Close',
    prev: 'Previous fruit or vegetable',
    next: 'Next fruit or vegetable',
    pronLead: 'Say',
    listen: (n, l) => 'Listen to ' + n + ' in ' + (l === 'id' ? 'Indonesian' : 'English'),
    photoAlt: (n) => 'Photo of ' + n,
    photoAria: (n) => 'Photo of ' + n + '. Tap for a surprise.',
    cardAria: (a, b) => a + ' (' + b + ')',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    langLabel: 'Language',
    modeExplore: 'Explore',
    modeShadow: 'Shadow',
    shadowPrompt: 'What fruit or vegetable is this?',
    shadowReveal: 'Reveal!',
    shadowNext: 'Next One',
    shadowPhotoAria: 'Reveal this fruit or vegetable',
    shadowBetul: (n) => "That's right! It's " + withArticle(n) + '!',
    shadowHmm: "Hmm, let's take a look…",
    shadowIni: (n) => "It's " + withArticle(n) + '!',
  },
};

/* ---------------------------------------------------------- */
/* 3. ELEMEN                                                  */
/* ---------------------------------------------------------- */
const root = document.documentElement;
const metaDesc = document.querySelector('meta[name="description"]');
const metaTheme = document.querySelector('meta[name="theme-color"]');
const metaAppTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
const brandText = document.getElementById('brandText');
const leadEl = document.getElementById('lead');
const tabsEl = document.getElementById('tabs');
const gridEl = document.getElementById('grid');
const parentTitleEl = document.getElementById('parentTitle');
const parentNoteEl = document.getElementById('parentNote');
const btnTheme = document.getElementById('btnTheme');
const langSwitch = document.getElementById('langSwitch');
const langBtns = Array.from(langSwitch.querySelectorAll('.lang-btn'));

const detailEl = document.getElementById('detail');
const sheetEl = document.getElementById('sheet');
const dClose = document.getElementById('dClose');
const dPhoto = document.getElementById('dPhoto');
const dImg = document.getElementById('dImg');
const dFallbackUse = document.getElementById('dFallbackUse');
const burstEl = document.getElementById('burst');
const dName = document.getElementById('dName');
const dNameText = document.getElementById('dNameText');
const dEn = document.getElementById('dEn');
const dSayMain = document.getElementById('dSayMain');
const dPron = document.getElementById('dPron');
const dChips = document.getElementById('dChips');
const dFact = document.getElementById('dFact');
const dPrev = document.getElementById('dPrev');
const dNext = document.getElementById('dNext');
const dCount = document.getElementById('dCount');
const hintlineEl = document.getElementById('hintline');

const modeTabsEl = document.getElementById('modeTabs');
const modeExploreEl = document.getElementById('modeExplore');
const modeShadowEl = document.getElementById('modeShadow');
const shadowStageEl = document.getElementById('shadowStage');
const shadowPromptEl = document.getElementById('shadowPrompt');
const shadowPhotoEl = document.getElementById('shadowPhoto');
const shadowImgEl = document.getElementById('shadowImg');
const shadowFallbackUse = document.getElementById('shadowFallbackUse');
const shadowChoicesEl = document.getElementById('shadowChoices');
const shadowResultEl = document.getElementById('shadowResult');
const shadowFactEl = document.getElementById('shadowFact');
const shadowRevealEl = document.getElementById('shadowReveal');
const shadowNextEl = document.getElementById('shadowNext');

/* ---------------------------------------------------------- */
/* 4. PENYIMPANAN & TEMA / BAHASA                             */
/* ---------------------------------------------------------- */
const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} },
};

let lang = store.get('littlelab.lang') === 'id' ? 'id' : 'en';
let theme = store.get('littlelab.theme') === 'dark' ? 'dark' : 'light';

const otherLang = () => (lang === 'id' ? 'en' : 'id');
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
  if (metaAppTitle) metaAppTitle.setAttribute('content', t.brand);

  brandText.textContent = t.brand;
  leadEl.textContent = t.lead;
  tabsEl.setAttribute('aria-label', t.tabsLabel);
  modeTabsEl.setAttribute('aria-label', t.modeLabel);
  parentTitleEl.textContent = t.parentTitle;
  parentNoteEl.textContent = t.parentNote;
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
  renderShadowLabels();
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
/* 4b. SUARA PENGUCAPAN (Web Speech API)                      */
/*     Memakai suara bawaan perangkat; tidak ada file audio.   */
/* ---------------------------------------------------------- */
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const SAY_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M11 5 6 9H3v6h3l5 4V5z" />' +
  '<path d="M15.2 8.8a4.6 4.6 0 0 1 0 6.4" />' +
  '<path d="M18.2 6a8.6 8.6 0 0 1 0 12" />' +
  '</svg>';
const CHAT_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M5 6h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />' +
  '<path d="M8 10h8M8 13h5" />' +
  '</svg>';

let activeSayBtn = null;

if (!canSpeak) document.documentElement.classList.add('no-tts');

if (canSpeak) {
  try {
    window.speechSynthesis.getVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        try { window.speechSynthesis.getVoices(); } catch (e) { /* abaikan */ }
      });
    }
  } catch (e) { /* abaikan */ }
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

/* Voice browser terbaik per bahasa (pendekatan pilot Junior A1 Meiword,
   tanpa file audio/Edge TTS atas keputusan Fahrur 2027-01-02). */
function bestVoice(code) {
  if (!canSpeak) return null;
  const want = code === 'id'
    ? ['gadis', 'ardi', 'google bahasa indonesia', 'indonesian']
    : ['aria', 'jenny', 'google us english', 'samantha', 'zira', 'english'];
  const voices = window.speechSynthesis.getVoices() || [];
  const norm = (v) => String(v.lang || '').replace('_', '-').toLowerCase();
  const same = voices.filter((v) => norm(v).startsWith(code));
  for (const name of want) {
    const hit = same.find((v) => String(v.name || '').toLowerCase().includes(name));
    if (hit) return hit;
  }
  const tag = code === 'id' ? 'id-id' : 'en-us';
  return same.find((v) => norm(v) === tag) || same.find((v) => v.default) || same[0] || null;
}

function speakName(text, code, btn) {
  if (!canSpeak || !text) return false;
  stopSpeech();
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = code === 'id' ? 'id-ID' : 'en-US';
    utter.rate = 0.84;
    utter.pitch = code === 'id' ? 1.04 : 1;
    const voice = bestVoice(code);
    if (voice) utter.voice = voice;

    if (btn) {
      activeSayBtn = btn;
      btn.classList.add('speaking');
    }
    const done = () => {
      // Jangan hapus status tombol baru kalau ucapan lama baru selesai.
      if (activeSayBtn === btn) clearSayState();
    };
    utter.onend = done;
    utter.onerror = done;

    try { window.speechSynthesis.resume(); } catch (e) { /* abaikan */ }
    window.speechSynthesis.speak(utter);
    return true;
  } catch (e) {
    clearSayState();
    return false;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSpeech();
});

/* ---------------------------------------------------------- */
/* 5. STATUS                                                  */
/* ---------------------------------------------------------- */
let activeGroup = GROUPS[0].id;
let viewList = [];      // buah/sayur di kelompok yang sedang tampil
let openIndex = -1;     // indeks buah/sayur di kartu besar
let closeTimer = 0;
let lastFocus = null;
let suppressPhotoClick = false;
let suppressCardClick = false;
let openedAt = 0;          // waktu popup dibuka, untuk menahan klik "hantu"
let cardPress = null;      // sentuhan yang sedang berlangsung di kartu
let mode = 'jelajah';      // 'jelajah' | 'bayangan'
let shadowItem = null;
let shadowChoices = [];
let shadowRevealed = false;
let shadowMsgType = '';    // '' | 'hmm' | 'betul' | 'ini'
let shadowTimer = 0;
const ghostClick = () => performance.now() - openedAt < 400;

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
  if (mode === 'bayangan') newShadow();
}

function itemsOf(groupId) {
  if (groupId === 'semua') return ITEMS.slice();
  return ITEMS.filter((a) => a.group === groupId);
}

/* ---------------------------------------------------------- */
/* 7. GRID BUAH & SAYUR                                       */
/* ---------------------------------------------------------- */
function renderGrid() {
  const t = T();
  const other = otherLang();
  viewList = itemsOf(activeGroup);
  gridEl.setAttribute('aria-labelledby', 'tab-' + activeGroup);
  gridEl.innerHTML = viewList.map((a, i) => {
    const main = a.name[lang];
    const sub = a.name[other];
    return `
    <button class="food" type="button" data-index="${i}"
      style="animation-delay:${Math.min(i, 8) * 30}ms" aria-label="${t.cardAria(main, sub)}">
      <span class="photo">
        <svg class="fallback" viewBox="0 0 100 100" aria-hidden="true"><use href="#${a.art}"></use></svg>
        <img src="${PHOTO(a)}" alt="${t.photoAlt(main)}" loading="lazy" decoding="async" draggable="false" />
      </span>
      <span class="nm">${main}</span>
      <span class="en">${sub}</span>
    </button>`;
  }).join('');
}

// Ilustrasi SVG cadangan tampil otomatis kalau foto CDN gagal dimuat.
gridEl.addEventListener('error', (e) => {
  const img = e.target;
  if (img instanceof HTMLImageElement && img.parentElement && img.parentElement.classList.contains('photo')) {
    img.remove();
  }
}, true);

dImg.addEventListener('load', () => { dImg.hidden = false; });
dImg.addEventListener('error', () => { dImg.hidden = true; });
shadowImgEl.addEventListener('load', () => { shadowImgEl.hidden = false; });
shadowImgEl.addEventListener('error', () => { shadowImgEl.hidden = true; });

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

/* Buka kartu saat jari diangkat. Di sebagian HP, event click bisa
   tertunda atau hilang setelah menggulir; pointerup jauh lebih andal.
   Event click tetap dipakai untuk keyboard dan browser lama. */
gridEl.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const card = e.target.closest('.food');
  if (!card) return;
  cardPress = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), card };
});

gridEl.addEventListener('pointerup', (e) => {
  if (!cardPress || e.pointerId !== cardPress.id) return;
  const p = cardPress;
  cardPress = null;
  if (performance.now() - p.t > 800) return;
  if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 12) return;
  suppressCardClick = true;
  setTimeout(() => { suppressCardClick = false; }, 500);
  openDetail(Number(p.card.dataset.index), p.card);
});

gridEl.addEventListener('pointercancel', () => { cardPress = null; });

gridEl.addEventListener('click', (e) => {
  const card = e.target.closest('.food');
  if (!card) return;
  if (suppressCardClick) { suppressCardClick = false; return; }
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
  openedAt = performance.now();
  detailEl.hidden = false;
  document.documentElement.classList.add('locked');
  document.body.classList.add('locked');
  void detailEl.offsetWidth;          // mulai transisi dari keadaan tersembunyi
  detailEl.classList.add('open');
  try { sheetEl.focus({ preventScroll: true }); } catch (e) { sheetEl.focus(); }
}

function closeDetail() {
  if (detailEl.hidden) return;
  stopSpeech();
  detailEl.classList.remove('open');
  document.documentElement.classList.remove('locked');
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
  const a = viewList[openIndex];
  if (!a) return;
  stopSpeech();

  const t = T();
  const other = otherLang();
  const group = GROUP_BY_ID[a.group];
  const main = a.name[lang];
  const sub = a.name[other];

  dNameText.textContent = main;
  dEn.textContent = '(' + sub + ')';

  const mainLabel = t.listen(main, lang);
  dSayMain.setAttribute('aria-label', mainLabel);
  dSayMain.title = mainLabel;

  // panduan cara baca untuk nama dari bahasa satunya, plus tombol speaker
  const guide = a.pron[other];
  dPron.innerHTML = `<span class="pron-ico" aria-hidden="true">${CHAT_SVG}</span>` +
    `<span class="pron-lead"></span> ` +
    `<span class="pron-word"></span><span class="pron-sep"></span> ` +
    `<strong class="pron-guide"></strong>` +
    `<button class="say say-sm" type="button">${SAY_SVG}</button>`;
  dPron.querySelector('.pron-lead').textContent = t.pronLead;
  dPron.querySelector('.pron-word').textContent = sub;
  dPron.querySelector('.pron-sep').textContent = ':';
  dPron.querySelector('.pron-guide').textContent = guide;

  const otherBtn = dPron.querySelector('.say');
  if (otherBtn) {
    const otherLabel = t.listen(sub, other);
    otherBtn.setAttribute('aria-label', otherLabel);
    otherBtn.title = otherLabel;
  }

  const info = [[group.icon, group.label[lang]]].concat(
    a.info[lang].map(([key, text]) => [CHIP_ICONS[key] || '', text])
  );
  dChips.innerHTML = info.map(([icon, text]) => `
    <span class="chip"><span class="chip-icon" aria-hidden="true">${icon}</span>${text}</span>`).join('');

  dFact.textContent = a.fact[lang];

  dFallbackUse.setAttribute('href', '#' + a.art);
  dImg.hidden = false;
  dImg.alt = t.photoAlt(main);
  dImg.fetchPriority = 'high';
  dImg.src = PHOTO(a);
  dPhoto.setAttribute('aria-label', t.photoAria(main));
  dImg.classList.remove('swap');
  void dImg.offsetWidth;
  dImg.classList.add('swap');

  // muat dulu foto sebelum/sesudahnya supaya panah terasa instan
  if (viewList.length > 1) {
    for (const dir of [1, -1]) {
      const neighbour = viewList[(openIndex + dir + viewList.length) % viewList.length];
      if (neighbour && neighbour !== a) {
        const pre = new Image();
        pre.decoding = 'async';
        pre.src = PHOTO(neighbour);
      }
    }
  }

  burstEl.textContent = '';
  dCount.textContent = (openIndex + 1) + ' / ' + viewList.length;
  sheetEl.scrollTop = 0;
}

function step(dir) {
  if (openIndex < 0 || !viewList.length) return;
  openIndex = (openIndex + dir + viewList.length) % viewList.length;
  renderDetail();
}

// Speaker di samping nama utama: ucapkan nama dalam bahasa yang sedang aktif.
dSayMain.addEventListener('click', () => {
  const a = viewList[openIndex];
  if (!a) return;
  speakName(a.name[lang], lang, dSayMain);
});

// Speaker di baris cara baca: ucapkan nama dari bahasa satunya.
// Tombol dibuat ulang tiap render, jadi pakai event delegation.
dPron.addEventListener('click', (e) => {
  const btn = e.target.closest('.say');
  if (!btn) return;
  const a = viewList[openIndex];
  if (!a) return;
  const other = otherLang();
  speakName(a.name[other], other, btn);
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

// ketuk latar = tutup
detailEl.addEventListener('click', (e) => {
  if (e.target !== detailEl) return;
  // Safari iOS kadang mengirim klik susulan di titik ketukan kartu;
  // jangan sampai popup langsung tertutup sesudah dibuka.
  if (ghostClick()) return;
  closeDetail();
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

// Saat popup terbuka, jangan biarkan halaman di belakang ikut tergulir
// ketika latar (bukan kartu) disentuh/digeser di iOS.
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

/* ---------------------------------------------------------- */
/* 10. KEJUTAN KETUK FOTO                                     */
/* ---------------------------------------------------------- */
const SPARKS = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.2 2.7 6.2 6.7.6-5 4.4 1.5 6.6L12 16.6 6.1 20l1.5-6.6-5-4.4 6.7-.6Z" fill="#ffd166"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.2-4.4-9.3-8A5.4 5.4 0 0 1 12 6.7a5.4 5.4 0 0 1 9.3 5.8c-2.1 3.6-9.3 8-9.3 8Z" fill="#fb7185"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14Z" fill="#4ade80"/><path d="M5.5 18.5c3-4 6-7 11-9" fill="none" stroke="#d1fae5" stroke-width="1.5" stroke-linecap="round"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l1.8 7 6.8 2.8-6.8 2.8-1.8 7-1.8-7L3.4 12l6.8-2.8Z" fill="#ffe29a"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4" fill="#ffc94f"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" stroke="#e5a100" stroke-width="1.8" stroke-linecap="round"/></svg>',
];

function sparkle(x, y) {
  if (burstEl.childElementCount > 30) burstEl.textContent = '';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const span = document.createElement('span');
    span.className = 'spark';
    span.innerHTML = SPARKS[i % SPARKS.length];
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
  // hindari kejutan yang terpicu oleh klik "hantu" tepat setelah popup terbuka
  if (ghostClick()) return;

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
/* 10b. MODE TEBAK BAYANGAN                                   */
/* Foto yang sama jadi bayangan buram lewat filter; tanpa       */
/* gambar tambahan. Tanpa skor: semua tebakan dirayakan.       */
/* ---------------------------------------------------------- */
function shadowPool() { return itemsOf(activeGroup); }

function pickShadowChoices(answer) {
  const pool = ITEMS.filter((a) => a.id !== answer.id);
  const picks = [answer];
  while (picks.length < 3 && pool.length) {
    const i = Math.floor(Math.random() * pool.length);
    picks.push(pool.splice(i, 1)[0]);
  }
  for (let i = picks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [picks[i], picks[j]] = [picks[j], picks[i]];
  }
  return picks;
}

function shadowText() {
  if (!shadowItem) return '';
  const t = T();
  if (shadowMsgType === 'hmm') return t.shadowHmm;
  if (shadowMsgType === 'betul') return t.shadowBetul(shadowItem.name[lang]);
  if (shadowMsgType === 'ini') return t.shadowIni(shadowItem.name[lang]);
  return '';
}

function newShadow() {
  clearTimeout(shadowTimer);
  const pool = shadowPool();
  if (!pool.length) return;
  let next = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1) {
    while (shadowItem && next.id === shadowItem.id) {
      next = pool[Math.floor(Math.random() * pool.length)];
    }
  }
  shadowItem = next;
  shadowChoices = pickShadowChoices(next);
  shadowRevealed = false;
  shadowMsgType = '';
  renderShadow();
}

function renderShadowLabels() {
  const t = T();
  modeExploreEl.textContent = t.modeExplore;
  modeShadowEl.textContent = t.modeShadow;
  shadowPromptEl.textContent = t.shadowPrompt;
  shadowRevealEl.textContent = t.shadowReveal;
  shadowNextEl.textContent = t.shadowNext;
  shadowPhotoEl.setAttribute('aria-label', t.shadowPhotoAria);
  if (mode === 'bayangan' && shadowItem) renderShadow(true);
}

function renderShadow(keepResult) {
  if (!shadowItem) return;
  const t = T();
  shadowStageEl.classList.toggle('revealed', shadowRevealed);
  shadowFallbackUse.setAttribute('href', '#' + shadowItem.art);
  shadowImgEl.hidden = false;
  shadowImgEl.src = PHOTO(shadowItem);
  shadowImgEl.alt = shadowRevealed ? t.photoAlt(shadowItem.name[lang]) : '';
  shadowChoicesEl.innerHTML = shadowChoices.map((a) =>
    `<button class="shadow-choice" type="button" data-id="${a.id}">${a.name[lang]}</button>`).join('');
  shadowRevealEl.hidden = shadowRevealed;
  shadowNextEl.hidden = !shadowRevealed;
  shadowFactEl.hidden = !shadowRevealed;
  if (shadowRevealed) {
    shadowFactEl.textContent = shadowItem.fact[lang];
  } else if (!keepResult) {
    shadowFactEl.textContent = '';
  }
  shadowResultEl.textContent = shadowText();
}

function revealShadow(type) {
  if (!shadowItem || shadowRevealed) return;
  clearTimeout(shadowTimer);
  shadowRevealed = true;
  shadowMsgType = type === 'betul' ? 'betul' : 'ini';
  renderShadow(true);
  speakName(shadowItem.name[lang], lang, null);
}

function setMode(next) {
  if (next === mode) return;
  stopSpeech();
  clearTimeout(shadowTimer);
  mode = next;
  for (const tab of modeTabsEl.querySelectorAll('.mode-tab')) {
    const on = tab.dataset.mode === mode;
    tab.classList.toggle('on', on);
    tab.setAttribute('aria-selected', String(on));
  }
  const shadow = mode === 'bayangan';
  gridEl.hidden = shadow;
  shadowStageEl.hidden = !shadow;
  if (shadow && !shadowItem) newShadow();
  else if (shadow) renderShadow(true);
}

modeTabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.mode-tab');
  if (tab) setMode(tab.dataset.mode);
});

shadowPhotoEl.addEventListener('click', () => revealShadow());
shadowRevealEl.addEventListener('click', () => revealShadow());
shadowNextEl.addEventListener('click', () => newShadow());

shadowChoicesEl.addEventListener('click', (e) => {
  const chip = e.target.closest('.shadow-choice');
  if (!chip || !shadowItem || shadowRevealed) return;
  if (chip.dataset.id === shadowItem.id) {
    revealShadow('betul');
  } else {
    shadowMsgType = 'hmm';
    shadowResultEl.textContent = shadowText();
    const correct = shadowChoicesEl.querySelector(`[data-id="${shadowItem.id}"]`);
    if (correct) correct.classList.add('pulse');
    clearTimeout(shadowTimer);
    shadowTimer = setTimeout(() => revealShadow(), 900);
  }
});

/* ---------------------------------------------------------- */
/* 11. MULAI                                                  */
/* ---------------------------------------------------------- */
applyLang();
