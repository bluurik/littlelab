/* ============================================================
   Mengenal Hewan · Little Lab
   Foto asli (CDN cdn.littlelab.my.id/hewan/img/), nama Indonesia + Inggris,
   satu fakta singkat, panduan cara baca (teks), dan kelompok.

   - 5 tab: Semua, Rumahan, Liar, Air, Kecil (49 hewan).
   - Ketuk kartu -> foto besar, nama, cara baca, info, fakta.
   - Panah / geser / tombol keyboard untuk pindah hewan.
   - Ketuk foto -> kejutan kecil (bintang & jejak kaki).
   - Tombol speaker mengucapkan nama Indonesia & Inggris
     memakai suara bawaan perangkat (Web Speech API).
   - Mode Dark / Light dan bahasa Indonesia / English,
     tersimpan di localStorage ('littlelab.theme', 'littlelab.lang').

   Tanpa file audio, tanpa library, tanpa akun.
   ============================================================ */
'use strict';

/* ---------------------------------------------------------- */
/* 1. DATA                                                    */
/*    name : nama Indonesia (id) dan Inggris (en)             */
/*    icon : ikon kelompok (SVG)                              */
/*    info : dua info kecil di kartu  [emoji, teks]           */
/*    fact : satu kalimat fakta                              */
/*    pron : panduan cara baca (teks)                        */
/*           pron.en = cara baca nama Inggris (mode ID)      */
/*           pron.id = cara baca nama Indonesia (mode EN)    */
/* ---------------------------------------------------------- */
const GROUPS = [
  {
    id: 'semua',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="15.5" rx="4.6" ry="3.9" fill="#ffb020"/><ellipse cx="5.2" cy="10.6" rx="2" ry="2.7" fill="#ffcf5c" transform="rotate(-18 5.2 10.6)"/><ellipse cx="9.2" cy="7.4" rx="2.1" ry="2.9" fill="#ffcf5c" transform="rotate(-6 9.2 7.4)"/><ellipse cx="14.8" cy="7.4" rx="2.1" ry="2.9" fill="#ffcf5c" transform="rotate(6 14.8 7.4)"/><ellipse cx="18.8" cy="10.6" rx="2" ry="2.7" fill="#ffcf5c" transform="rotate(18 18.8 10.6)"/></svg>',
    name: { id: 'Semua', en: 'All' },
    label: { id: 'Semua hewan', en: 'All animals' },
  },
  {
    id: 'rumahan',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.6 12 3l9 7.6V20a1 1 0 0 1-1 1h-4.6v-5.6a3.4 3.4 0 0 0-6.8 0V21H4a1 1 0 0 1-1-1V10.6Z" fill="#ffcf5c" stroke="#a85f00" stroke-width="1.1" stroke-linejoin="round"/><path d="M12 3 3 10.6h18L12 3Z" fill="#ff9f43" stroke="#a85f00" stroke-width="1.1" stroke-linejoin="round"/></svg>',
    name: { id: 'Rumahan', en: 'Home' },
    label: { id: 'Hewan rumahan', en: 'Home animals' },
  },
  {
    id: 'liar',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="10.7" y="17" width="2.6" height="4" rx="1" fill="#8a5a2b"/><path d="M12 2.5 18 11h-3.2l4.2 6H5l4.2-6H6L12 2.5Z" fill="#54b86a"/><path d="M12 2.5 18 11h-3.2l4.2 6H12V2.5Z" fill="#3f9e55"/></svg>',
    name: { id: 'Liar', en: 'Wild' },
    label: { id: 'Hewan liar', en: 'Wild animals' },
  },
  {
    id: 'laut',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M3 9c2.2 0 2.2-2 4.4-2S9.6 9 11.8 9 14 7 16.2 7 18.4 9 20.6 9" stroke="#8ed1ff" stroke-width="2.6"/><path d="M3 15c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2" stroke="#4aa3ff" stroke-width="2.6"/></svg>',
    name: { id: 'Air', en: 'Water' },
    label: { id: 'Hewan air', en: 'Water animals' },
  },
  {
    id: 'kecil',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="#e2564b"/><path d="M8.2 6.5C9 5.6 10.4 5 12 5s3 .6 3.8 1.5c.4.5.1 1.2-.5 1.2H8.7c-.6 0-.9-.7-.5-1.2Z" fill="#2f3542"/><path d="M12 7.7V21" stroke="#2f3542" stroke-width="1.3"/><circle cx="8.5" cy="11.4" r="1.2" fill="#2f3542"/><circle cx="15.5" cy="11.4" r="1.2" fill="#2f3542"/><circle cx="8.9" cy="16.4" r="1" fill="#2f3542"/><circle cx="15.1" cy="16.4" r="1" fill="#2f3542"/></svg>',
    name: { id: 'Kecil', en: 'Small' },
    label: { id: 'Hewan kecil', en: 'Small animals' },
  },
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
      id: 'Ayam betina bertelur. Ayam jantan berkokok di pagi hari.',
      en: 'Hens lay eggs. Roosters crow in the morning.',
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
    pron: { en: 'goht', id: 'KAHM-bing' },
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

  {
    id: 'kuda', group: 'rumahan',
    name: { id: 'Kuda', en: 'Horse' },
    info: {
      id: [['🏃', 'Lari cepat'], ['🌿', 'Makan rumput']],
      en: [['🏃', 'Runs fast'], ['🌿', 'Eats grass']],
    },
    fact: {
      id: 'Kuda bisa berlari sangat cepat dan suka makan rumput.',
      en: 'Horses can run very fast and love to eat grass.',
    },
    pron: { en: 'hors', id: 'KOO-dah' },
  },
  {
    id: 'domba', group: 'rumahan',
    name: { id: 'Domba', en: 'Sheep' },
    info: {
      id: [['🧶', 'Bulu wol tebal'], ['🌿', 'Makan rumput']],
      en: [['🧶', 'Thick wool'], ['🌿', 'Eats grass']],
    },
    fact: {
      id: 'Bulu domba yang tebal disebut wol. Wol bisa dibuat baju hangat.',
      en: 'A sheep’s thick coat is called wool. Wool can be made into warm clothes.',
    },
    pron: { en: 'syip', id: 'DOM-bah' },
  },
  {
    id: 'kelinci', group: 'rumahan',
    name: { id: 'Kelinci', en: 'Rabbit' },
    info: {
      id: [['👂', 'Telinga panjang'], ['🥕', 'Suka wortel']],
      en: [['👂', 'Long ears'], ['🥕', 'Loves carrots']],
    },
    fact: {
      id: 'Kelinci punya telinga panjang dan suka melompat.',
      en: 'Rabbits have long ears and love to hop.',
    },
    pron: { en: 're-bit', id: 'ke-LIN-chi' },
  },
  {
    id: 'babi', group: 'rumahan',
    name: { id: 'Babi', en: 'Pig' },
    info: {
      id: [['🐽', 'Hidung pesek'], ['💦', 'Suka lumpur']],
      en: [['🐽', 'Flat nose'], ['💦', 'Loves mud']],
    },
    fact: {
      id: 'Babi suka berguling di lumpur supaya badannya sejuk.',
      en: 'Pigs love to roll in mud to keep their bodies cool.',
    },
    pron: { en: 'pig', id: 'BAH-bee' },
  },
  {
    id: 'kerbau', group: 'rumahan',
    name: { id: 'Kerbau', en: 'Buffalo' },
    info: {
      id: [['🌀', 'Tanduk melengkung'], ['💧', 'Suka berendam']],
      en: [['🌀', 'Curved horns'], ['💧', 'Loves soaking']],
    },
    fact: {
      id: 'Kerbau suka berendam di air supaya tidak kepanasan.',
      en: 'Buffaloes love to soak in water so they do not get too hot.',
    },
    pron: { en: 'ba-fe-lo', id: 'ker-BAU' },
  },
  {
    id: 'merpati', group: 'rumahan',
    name: { id: 'Merpati', en: 'Pigeon' },
    info: {
      id: [['🪶', 'Punya sayap'], ['🏠', 'Ingat jalan pulang']],
      en: [['🪶', 'Has wings'], ['🏠', 'Finds its way home']],
    },
    fact: {
      id: 'Merpati bisa terbang jauh dan ingat jalan pulang ke rumahnya.',
      en: 'Pigeons can fly far away and still find their way home.',
    },
    pron: { en: 'pi-jen', id: 'mer-PAH-tee' },
  },

  /* --- hewan liar --- */
  {
    id: 'singa', group: 'liar',
    name: { id: 'Singa', en: 'Lion' },
    info: {
      id: [['🌾', 'Hidup di savana'], ['📣', 'Mengaum keras']],
      en: [['🌾', 'Lives on the savanna'], ['📣', 'Roars loudly']],
    },
    fact: {
      id: 'Singa hidup di padang rumput. Suaranya mengaum keras!',
      en: 'Lions live on grasslands. Their roar is loud!',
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

  {
    id: 'orangutan', group: 'liar',
    name: { id: 'Orangutan', en: 'Orangutan' },
    info: {
      id: [['🦧', 'Lengan panjang'], ['🌳', 'Tinggal di pohon']],
      en: [['🦧', 'Long arms'], ['🌳', 'Lives in trees']],
    },
    fact: {
      id: 'Orangutan tinggal di pohon hutan dan suka makan buah.',
      en: 'Orangutans live in forest trees and love to eat fruit.',
    },
    pron: { en: 'o-rang-oo-tan', id: 'o-rahng-OO-tahn' },
  },
  {
    id: 'beruang', group: 'liar',
    name: { id: 'Beruang', en: 'Bear' },
    info: {
      id: [['🐻', 'Badan besar'], ['🍯', 'Suka madu']],
      en: [['🐻', 'Big body'], ['🍯', 'Loves honey']],
    },
    fact: {
      id: 'Beruang cokelat suka makan ikan, buah, dan madu.',
      en: 'Brown bears love to eat fish, berries, and honey.',
    },
    pron: { en: 'ber', id: 'be-ROO-ahng' },
  },
  {
    id: 'rusa', group: 'liar',
    name: { id: 'Rusa', en: 'Deer' },
    info: {
      id: [['🦌', 'Tanduk bercabang'], ['🏃', 'Lari cepat']],
      en: [['🦌', 'Branching antlers'], ['🏃', 'Runs fast']],
    },
    fact: {
      id: 'Rusa jantan punya tanduk besar yang bercabang seperti ranting.',
      en: 'Male deer have big antlers that branch like twigs.',
    },
    pron: { en: 'dir', id: 'ROO-sah' },
  },
  {
    id: 'kanguru', group: 'liar',
    name: { id: 'Kanguru', en: 'Kangaroo' },
    info: {
      id: [['🦘', 'Melompat jauh'], ['👶', 'Punya kantong']],
      en: [['🦘', 'Hops far'], ['👶', 'Has a pouch']],
    },
    fact: {
      id: 'Bayi kanguru tinggal di kantong ibunya sampai cukup besar.',
      en: 'A baby kangaroo lives in its mother’s pouch until it is big enough.',
    },
    pron: { en: 'keng-ge-roo', id: 'kahng-GOO-roo' },
  },
  {
    id: 'panda', group: 'liar',
    name: { id: 'Panda', en: 'Panda' },
    info: {
      id: [['🎋', 'Makan bambu'], ['⚫', 'Hitam dan putih']],
      en: [['🎋', 'Eats bamboo'], ['⚫', 'Black and white']],
    },
    fact: {
      id: 'Panda suka makan bambu hampir sepanjang hari.',
      en: 'Pandas love to eat bamboo for most of the day.',
    },
    pron: { en: 'pen-da', id: 'PAHN-dah' },
  },
  {
    id: 'serigala', group: 'liar',
    name: { id: 'Serigala', en: 'Wolf' },
    info: {
      id: [['🐺', 'Hidup berkelompok'], ['🌙', 'Melolong']],
      en: [['🐺', 'Lives in a pack'], ['🌙', 'Howls']],
    },
    fact: {
      id: 'Serigala hidup berkelompok dan melolong untuk memanggil temannya.',
      en: 'Wolves live in packs and howl to call their friends.',
    },
    pron: { en: 'wulf', id: 'se-ree-GAH-lah' },
  },
  {
    id: 'beruang-kutub', group: 'liar',
    name: { id: 'Beruang Kutub', en: 'Polar Bear' },
    info: {
      id: [['❄️', 'Tinggal di salju'], ['🏊', 'Berenang hebat']],
      en: [['❄️', 'Lives in the snow'], ['🏊', 'Great swimmer']],
    },
    fact: {
      id: 'Beruang kutub berbulu putih tebal supaya hangat di salju. Dia juga berenang sangat hebat.',
      en: 'Polar bears have thick white fur to stay warm in the snow. They are great swimmers too.',
    },
    pron: { en: 'POH-ler bair', id: 'beh-roo-AHNG KOO-toob' },
  },

  {
    id: 'koala', group: 'liar',
    name: { id: 'Koala', en: 'Koala' },
    info: {
      id: [['🐨', 'Tinggal di pohon'], ['🌿', 'Makan daun']],
      en: [['🐨', 'Lives in trees'], ['🌿', 'Eats leaves']],
    },
    fact: {
      id: 'Koala suka tidur lama di pohon dan makan daun eukaliptus.',
      en: 'Koalas sleep a long time in trees and eat eucalyptus leaves.',
    },
    pron: { en: 'koh-AH-luh', id: 'koh-AH-lah' },
  },
  {
    id: 'flamingo', group: 'liar',
    name: { id: 'Flamingo', en: 'Flamingo' },
    info: {
      id: [['🦩', 'Berwarna pink'], ['🦵', 'Kaki panjang']],
      en: [['🦩', 'Pink feathers'], ['🦵', 'Long legs']],
    },
    fact: {
      id: 'Bulu flamingo berwarna pink karena makanan yang dimakannya.',
      en: 'A flamingo\'s feathers are pink because of the food it eats.',
    },
    pron: { en: 'fluh-MING-goh', id: 'flah-MING-goh' },
  },
  {
    id: 'merak', group: 'liar',
    name: { id: 'Merak', en: 'Peacock' },
    info: {
      id: [['🦚', 'Ekor indah'], ['👁️', 'Seperti mata']],
      en: [['🦚', 'Beautiful tail'], ['👁️', 'Eye-like spots']],
    },
    fact: {
      id: 'Merak jantan membuka ekornya yang indah seperti kipas besar.',
      en: 'A male peacock opens its beautiful tail like a big fan.',
    },
    pron: { en: 'PEE-kok', id: 'meh-RAHK' },
  },
  {
    id: 'kuda-nil', group: 'liar',
    name: { id: 'Kuda Nil', en: 'Hippopotamus' },
    info: {
      id: [['🦛', 'Badan besar'], ['💧', 'Suka berendam']],
      en: [['🦛', 'Big body'], ['💧', 'Loves the water']],
    },
    fact: {
      id: 'Kuda nil suka berendam di air supaya badannya tetap sejuk.',
      en: 'Hippos love to soak in water to keep their bodies cool.',
    },
    pron: { en: 'hip-uh-POT-uh-mus', id: 'KOO-dah NEEL' },
  },
  {
    id: 'badak', group: 'liar',
    name: { id: 'Badak', en: 'Rhinoceros' },
    info: {
      id: [['🦏', 'Punya cula'], ['🌿', 'Makan tumbuhan']],
      en: [['🦏', 'Has a horn'], ['🌿', 'Eats plants']],
    },
    fact: {
      id: 'Badak punya cula di hidungnya dan suka makan rumput serta daun.',
      en: 'A rhinoceros has a horn on its nose and eats grass and leaves.',
    },
    pron: { en: 'ry-NOS-uh-rus', id: 'BAH-dahk' },
  },
  {
    id: 'cheetah', group: 'liar',
    name: { id: 'Cheetah', en: 'Cheetah' },
    info: {
      id: [['🐆', 'Berbintik'], ['💨', 'Lari cepat']],
      en: [['🐆', 'Has spots'], ['💨', 'Runs fast']],
    },
    fact: {
      id: 'Cheetah adalah hewan darat tercepat di dunia.',
      en: 'The cheetah is the fastest land animal in the world.',
    },
    pron: { en: 'CHEE-tuh', id: 'CHEE-tah' },
  },
  {
    id: 'gorila', group: 'liar',
    name: { id: 'Gorila', en: 'Gorilla' },
    info: {
      id: [['🦍', 'Kuat sekali'], ['🌿', 'Makan tumbuhan']],
      en: [['🦍', 'Very strong'], ['🌿', 'Eats plants']],
    },
    fact: {
      id: 'Gorila adalah kera terbesar dan suka makan daun serta buah.',
      en: 'Gorillas are the largest apes and love to eat leaves and fruit.',
    },
    pron: { en: 'guh-RIL-uh', id: 'goh-REE-lah' },
  },
  {
    id: 'unta', group: 'liar',
    name: { id: 'Unta', en: 'Camel' },
    info: {
      id: [['🐪', 'Punya punuk'], ['🏜️', 'Tinggal di gurun']],
      en: [['🐪', 'Has a hump'], ['🏜️', 'Lives in the desert']],
    },
    fact: {
      id: 'Punuk unta menyimpan lemak, jadi unta kuat berjalan jauh di gurun.',
      en: 'A camel\'s hump stores fat, so it can walk far in the desert.',
    },
    pron: { en: 'KAM-uhl', id: 'OON-tah' },
  },
  {
    id: 'rubah', group: 'liar',
    name: { id: 'Rubah', en: 'Fox' },
    info: {
      id: [['🦊', 'Bulu oranye'], ['👂', 'Telinga tajam']],
      en: [['🦊', 'Orange fur'], ['👂', 'Sharp ears']],
    },
    fact: {
      id: 'Rubah berbulu oranye dan punya pendengaran yang sangat tajam.',
      en: 'Foxes have orange fur and very sharp hearing.',
    },
    pron: { en: 'foks', id: 'ROO-bah' },
  },
  {
    id: 'komodo', group: 'liar',
    name: { id: 'Komodo', en: 'Komodo Dragon' },
    info: {
      id: [['🦎', 'Kadal besar'], ['🇮🇩', 'Dari Indonesia']],
      en: [['🦎', 'Big lizard'], ['🇮🇩', 'From Indonesia']],
    },
    fact: {
      id: 'Komodo adalah kadal terbesar di dunia dan tinggal di Indonesia.',
      en: 'The Komodo dragon is the largest lizard in the world and lives in Indonesia.',
    },
    pron: { en: 'kuh-MOH-doh DRAG-uhn', id: 'koh-MOH-doh' },
  },
  {
    id: 'elang', group: 'liar',
    name: { id: 'Elang', en: 'Eagle' },
    info: {
      id: [['🦅', 'Terbang tinggi'], ['👀', 'Mata tajam']],
      en: [['🦅', 'Flies high'], ['👀', 'Sharp eyes']],
    },
    fact: {
      id: 'Elang terbang tinggi dan bisa melihat jauh dengan matanya yang tajam.',
      en: 'Eagles fly high and can see far with their sharp eyes.',
    },
    pron: { en: 'EE-guhl', id: 'EH-lahng' },
  },

  /* --- hewan air --- */
  {
    id: 'ikan', group: 'laut',
    name: { id: 'Ikan Mas', en: 'Goldfish' },
    info: {
      id: [['💧', 'Hidup di air'], ['🫧', 'Bernapas dengan insang']],
      en: [['💧', 'Lives in water'], ['🫧', 'Breathes with gills']],
    },
    fact: {
      id: 'Ikan mas berenang di air dan bernapas dengan insang.',
      en: 'Goldfish swim in the water and breathe with their gills.',
    },
    pron: { en: 'gould-fis', id: 'EE-kahn mahs' },
  },
  {
    id: 'paus', group: 'laut',
    name: { id: 'Paus', en: 'Whale' },
    info: {
      id: [['🌊', 'Hidup di laut'], ['💨', 'Bernapas udara']],
      en: [['🌊', 'Lives in the ocean'], ['💨', 'Breathes air']],
    },
    fact: {
      id: 'Paus hewan paling besar di laut, tapi ia bukan ikan. Paus bernapas udara.',
      en: 'Whales are the biggest animals in the ocean, but they are not fish. They breathe air.',
    },
    pron: { en: 'weil', id: 'PAH-oos' },
  },
  {
    id: 'lumba-lumba', group: 'laut',
    name: { id: 'Lumba-lumba', en: 'Dolphin' },
    info: {
      id: [['💨', 'Bernapas udara'], ['🤸', 'Suka melompat']],
      en: [['💨', 'Breathes air'], ['🤸', 'Loves to leap']],
    },
    fact: {
      id: 'Lumba-lumba juga bukan ikan. Ia bernapas udara dan suka melompat di atas ombak.',
      en: 'Dolphins are not fish either. They breathe air and love to jump over waves.',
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
    id: 'penyu', group: 'laut',
    name: { id: 'Penyu', en: 'Sea Turtle' },
    info: {
      id: [['🐢', 'Punya sirip'], ['🏊', 'Pintar berenang']],
      en: [['🐢', 'Has flippers'], ['🏊', 'Great swimmer']],
    },
    fact: {
      id: 'Penyu hidup di laut dan berenang memakai siripnya. Ia naik ke pantai untuk bertelur.',
      en: 'Sea turtles live in the ocean and swim with their flippers. They come ashore to lay eggs.',
    },
    pron: { en: 'si ter-tel', id: 'pe-NYOO' },
  },

  {
    id: 'hiu', group: 'laut',
    name: { id: 'Hiu', en: 'Shark' },
    info: {
      id: [['🦈', 'Gigi tajam'], ['🏊', 'Berenang cepat']],
      en: [['🦈', 'Sharp teeth'], ['🏊', 'Swims fast']],
    },
    fact: {
      id: 'Hiu adalah ikan dengan banyak gigi tajam dan hidup di laut.',
      en: 'Sharks are fish with many sharp teeth and live in the sea.',
    },
    pron: { en: 'syark', id: 'HEE-oo' },
  },
  {
    id: 'bintang-laut', group: 'laut',
    name: { id: 'Bintang Laut', en: 'Starfish' },
    info: {
      id: [['⭐', 'Lima lengan'], ['🌊', 'Hidup di laut']],
      en: [['⭐', 'Five arms'], ['🌊', 'Lives in the sea']],
    },
    fact: {
      id: 'Bintang laut punya lima lengan dan berjalan pelan di dasar laut.',
      en: 'Starfish have five arms and walk slowly on the sea floor.',
    },
    pron: { en: 'star-fis', id: 'bin-TAHNG LAH-oot' },
  },
  {
    id: 'ubur-ubur', group: 'laut',
    name: { id: 'Ubur-ubur', en: 'Jellyfish' },
    info: {
      id: [['🪼', 'Badan bening'], ['🦴', 'Tidak bertulang']],
      en: [['🪼', 'See-through body'], ['🦴', 'No bones']],
    },
    fact: {
      id: 'Badan ubur-ubur lunak dan bening seperti jeli. Ia tidak punya tulang.',
      en: 'A jellyfish has a soft, see-through body like jelly. It has no bones.',
    },
    pron: { en: 'je-li-fis', id: 'OO-boor OO-boor' },
  },
  {
    id: 'kuda-laut', group: 'laut',
    name: { id: 'Kuda Laut', en: 'Seahorse' },
    info: {
      id: [['🐴', 'Mirip kuda kecil'], ['🌀', 'Ekor melilit']],
      en: [['🐴', 'Like a tiny horse'], ['🌀', 'Curling tail']],
    },
    fact: {
      id: 'Kuda laut berenang tegak dan ekornya bisa melilit rumput laut.',
      en: 'Seahorses swim upright and can curl their tails around seaweed.',
    },
    pron: { en: 'si-hors', id: 'KOO-dah LAH-oot' },
  },
  {
    id: 'penguin', group: 'laut',
    name: { id: 'Penguin', en: 'Penguin' },
    info: {
      id: [['🐧', 'Tidak bisa terbang'], ['🏊', 'Berenang hebat']],
      en: [['🐧', 'Cannot fly'], ['🏊', 'Great swimmer']],
    },
    fact: {
      id: 'Penguin adalah burung yang tidak bisa terbang, tapi berenang sangat hebat.',
      en: 'Penguins are birds that cannot fly, but they swim very well.',
    },
    pron: { en: 'peng-gwin', id: 'peng-GOO-een' },
  },
  {
    id: 'anjing-laut', group: 'laut',
    name: { id: 'Anjing Laut', en: 'Seal' },
    info: {
      id: [['❄️', 'Tinggal di es'], ['🏊', 'Berenang hebat']],
      en: [['❄️', 'Lives on the ice'], ['🏊', 'Great swimmer']],
    },
    fact: {
      id: 'Anjing laut berenang hebat di laut dingin dan beristirahat di atas es.',
      en: 'Seals swim very well in the cold sea and rest on the ice.',
    },
    pron: { en: 'seel', id: 'AHN-jing LOWT' },
  },
  {
    id: 'buaya', group: 'laut',
    name: { id: 'Buaya', en: 'Crocodile' },
    info: {
      id: [['🐊', 'Gigi tajam'], ['💧', 'Air dan darat']],
      en: [['🐊', 'Sharp teeth'], ['💧', 'Water and land']],
    },
    fact: {
      id: 'Buaya bisa berenang di air dan berjalan di darat. Giginya banyak dan tajam.',
      en: 'Crocodiles can swim in water and walk on land. They have many sharp teeth.',
    },
    pron: { en: 'kro-ko-dail', id: 'boo-AH-yah' },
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
    pron: { en: 'ent', id: 'suh-MOOT' },
  },
  {
    id: 'tikus', group: 'kecil',
    name: { id: 'Tikus', en: 'Mouse' },
    info: {
      id: [['👂', 'Telinga besar'], ['🌾', 'Suka biji-bijian']],
      en: [['👂', 'Big ears'], ['🌾', 'Loves seeds']],
    },
    fact: {
      id: 'Tikus punya telinga besar, ekor panjang, dan suka biji-bijian.',
      en: 'Mice have big ears, long tails, and love seeds.',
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
  {
    id: 'capung', group: 'kecil',
    name: { id: 'Capung', en: 'Dragonfly' },
    info: {
      id: [['🪽', 'Sayap bening'], ['💨', 'Terbang cepat']],
      en: [['🪽', 'Clear wings'], ['💨', 'Flies fast']],
    },
    fact: {
      id: 'Capung terbang sangat cepat dengan sayapnya yang bening.',
      en: 'Dragonflies fly very fast with their clear wings.',
    },
    pron: { en: 'dre-gen-flai', id: 'chah-POONG' },
  },
  {
    id: 'belalang', group: 'kecil',
    name: { id: 'Belalang', en: 'Grasshopper' },
    info: {
      id: [['🦵', 'Kaki panjang'], ['🦘', 'Melompat jauh']],
      en: [['🦵', 'Long legs'], ['🦘', 'Hops far']],
    },
    fact: {
      id: 'Belalang melompat jauh dengan kaki belakangnya yang panjang.',
      en: 'Grasshoppers hop far with their long back legs.',
    },
    pron: { en: 'gras-ho-per', id: 'be-LAH-lahng' },
  },
  {
    id: 'siput', group: 'kecil',
    name: { id: 'Siput', en: 'Snail' },
    info: {
      id: [['🐌', 'Punya cangkang'], ['🐢', 'Berjalan pelan']],
      en: [['🐌', 'Has a shell'], ['🐢', 'Moves slowly']],
    },
    fact: {
      id: 'Siput membawa cangkangnya ke mana-mana dan berjalan sangat pelan.',
      en: 'Snails carry their shells everywhere and move very slowly.',
    },
    pron: { en: 'sneil', id: 'SEE-poot' },
  },
  {
    id: 'laba-laba', group: 'kecil',
    name: { id: 'Laba-laba', en: 'Spider' },
    info: {
      id: [['🕷️', 'Delapan kaki'], ['🕸️', 'Membuat jaring']],
      en: [['🕷️', 'Eight legs'], ['🕸️', 'Makes webs']],
    },
    fact: {
      id: 'Laba-laba punya delapan kaki dan membuat jaring untuk menangkap serangga.',
      en: 'Spiders have eight legs and make webs to catch insects.',
    },
    pron: { en: 'spai-der', id: 'LAH-bah LAH-bah' },
  },
  {
    id: 'kunang-kunang', group: 'kecil',
    name: { id: 'Kunang-kunang', en: 'Firefly' },
    info: {
      id: [['✨', 'Bercahaya'], ['🌙', 'Keluar malam hari']],
      en: [['✨', 'Glows'], ['🌙', 'Out at night']],
    },
    fact: {
      id: 'Kunang-kunang mengeluarkan cahaya kecil di malam hari.',
      en: 'Fireflies make a tiny light at night.',
    },
    pron: { en: 'fai-er-flai', id: 'KOO-nahng KOO-nahng' },
  },
  {
    id: 'ulat', group: 'kecil',
    name: { id: 'Ulat', en: 'Caterpillar' },
    info: {
      id: [['🍃', 'Makan daun'], ['🦋', 'Jadi kupu-kupu']],
      en: [['🍃', 'Eats leaves'], ['🦋', 'Becomes a butterfly']],
    },
    fact: {
      id: 'Ulat makan banyak daun, lalu berubah menjadi kupu-kupu.',
      en: 'Caterpillars eat lots of leaves, then turn into butterflies.',
    },
    pron: { en: 'ke-ter-pi-ler', id: 'OO-laht' },
  },
  {
    id: 'kura-kura', group: 'kecil',
    name: { id: 'Kura-kura', en: 'Tortoise' },
    info: {
      id: [['🐢', 'Tempurung keras'], ['🌿', 'Tinggal di darat']],
      en: [['🐢', 'Hard shell'], ['🌿', 'Lives on land']],
    },
    fact: {
      id: 'Kura-kura tinggal di darat dan berjalan pelan. Tempurungnya keras dan kuat.',
      en: 'Tortoises live on land and walk slowly. Their shells are hard and strong.',
    },
    pron: { en: 'tor-tes', id: 'KOO-rah KOO-rah' },
  },
  {
    id: 'landak', group: 'kecil',
    name: { id: 'Landak', en: 'Hedgehog' },
    info: {
      id: [['🦔', 'Berduri'], ['🌙', 'Keluar malam']],
      en: [['🦔', 'Has spines'], ['🌙', 'Out at night']],
    },
    fact: {
      id: 'Landak bisa menggulung jadi bola berduri untuk melindungi diri.',
      en: 'A hedgehog can curl into a spiky ball to protect itself.',
    },
    pron: { en: 'HEJ-hog', id: 'LAHN-dahk' },
  },
  {
    id: 'tupai', group: 'kecil',
    name: { id: 'Tupai', en: 'Squirrel' },
    info: {
      id: [['🐿️', 'Ekor lebat'], ['🌰', 'Suka kacang']],
      en: [['🐿️', 'Bushy tail'], ['🌰', 'Loves nuts']],
    },
    fact: {
      id: 'Tupai pandai memanjat pohon dan menyimpan kacang untuk dimakan nanti.',
      en: 'Squirrels climb trees well and hide nuts to eat later.',
    },
    pron: { en: 'SKWUR-uhl', id: 'TOO-py' },
  },
  {
    id: 'kelelawar', group: 'kecil',
    name: { id: 'Kelelawar', en: 'Bat' },
    info: {
      id: [['🦇', 'Bisa terbang'], ['🙃', 'Tidur terbalik']],
      en: [['🦇', 'Can fly'], ['🙃', 'Sleeps upside down']],
    },
    fact: {
      id: 'Kelelawar adalah satu-satunya mamalia yang bisa terbang.',
      en: 'Bats are the only mammals that can fly.',
    },
    pron: { en: 'bat', id: 'keh-leh-LAH-wahr' },
  },
];

const GROUP_BY_ID = {};
for (const g of GROUPS) GROUP_BY_ID[g.id] = g;

const PHOTO = (animal) => 'https://cdn.littlelab.my.id/hewan/img/' + animal.id + '.jpg';

/* ---------------------------------------------------------- */
/* 2. TEKS ANTARMUKA (ID / EN)                                */
/* ---------------------------------------------------------- */
const TEXT = {
  id: {
    docTitle: 'Mengenal Hewan · Little Lab',
    metaDesc: 'Mengenal Hewan · ketuk foto hewan untuk melihat nama, cara baca, fakta singkat, dan kelompoknya. Ada suara pengucapan Indonesia/English, mode terang/gelap, dan bahasa Indonesia/English. Tanpa iklan dan tanpa akun. Dibuat untuk Besta.',
    brand: 'Mengenal Hewan',
    lead: 'Ketuk hewan untuk melihat lebih dekat.',
    tabsLabel: 'Kelompok hewan',
    creditLead: 'Dibuat untuk',
    hintline: 'Geser foto atau ketuk panah untuk pindah hewan',
    close: 'Tutup',
    prev: 'Hewan sebelumnya',
    next: 'Hewan berikutnya',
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
    shadowPrompt: 'Hewan apa ini?',
    shadowReveal: 'Lihat!',
    shadowNext: 'Hewan Berikutnya',
    shadowPhotoAria: 'Lihat hewan ini',
    shadowBetul: (n) => 'Betul! Ini ' + n.toLowerCase() + '!',
    shadowHmm: 'Hmm, coba lihat ya…',
    shadowIni: (n) => 'Ini ' + n + '!',
  },
  en: {
    docTitle: 'Animals · Little Lab',
    metaDesc: 'Animals · tap an animal photo to see its name, how to say it, a short fact, and its group. Indonesian/English pronunciation audio, light/dark mode, and Indonesian/English available. No ads and no account. Made for Besta.',
    brand: 'Animals',
    lead: 'Tap an animal to take a closer look.',
    tabsLabel: 'Animal groups',
    creditLead: 'Made for',
    hintline: 'Swipe the photo or tap the arrows to see more animals',
    close: 'Close',
    prev: 'Previous animal',
    next: 'Next animal',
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
    shadowPrompt: 'What animal is this?',
    shadowReveal: 'Reveal!',
    shadowNext: 'Next Animal',
    shadowPhotoAria: 'Reveal this animal',
    shadowBetul: (n) => "That's right! It's a " + n.toLowerCase() + '!',
    shadowHmm: "Hmm, let's take a look…",
    shadowIni: (n) => "It's a " + n + '!',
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

let activeSayBtn = null;

if (!canSpeak) document.documentElement.classList.add('no-tts');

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

function speakName(text, code, btn) {
  if (!canSpeak || !text) return false;
  stopSpeech();
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = code === 'id' ? 'id-ID' : 'en-US';
    utter.rate = 0.82;
    utter.pitch = code === 'id' ? 1.04 : 1;
    const tag = utter.lang.toLowerCase();
    const voices = window.speechSynthesis.getVoices() || [];
    const norm = (v) => String(v.lang || '').replace('_', '-').toLowerCase();
    const voice = voices.find((v) => norm(v) === tag) ||
      voices.find((v) => norm(v).startsWith(code + '-')) ||
      voices.find((v) => norm(v).startsWith(code));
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
let viewList = [];      // hewan di kelompok yang sedang tampil
let openIndex = -1;     // indeks hewan di kartu besar
let closeTimer = 0;
let lastFocus = null;
let suppressPhotoClick = false;
let suppressCardClick = false;
let openedAt = 0;          // waktu popup dibuka, untuk menahan klik "hantu"
let cardPress = null;      // sentuhan yang sedang berlangsung di kartu
let mode = 'jelajah';      // 'jelajah' | 'bayangan'
let shadowAnimal = null;
let shadowChoices = [];
let shadowRevealed = false;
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

function animalsOf(groupId) {
  if (groupId === 'semua') return ANIMALS.slice();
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
        <img src="${PHOTO(a)}" alt="${t.photoAlt(main)}" loading="lazy" decoding="async" draggable="false" />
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

/* Buka kartu saat jari diangkat. Di sebagian HP, event click bisa
   tertunda atau hilang setelah menggulir; pointerup jauh lebih andal.
   Event click tetap dipakai untuk keyboard dan browser lama. */
gridEl.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const card = e.target.closest('.animal');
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
  const card = e.target.closest('.animal');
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

const ANIMAL_SOUNDS = new Set(["anjing", "ayam", "babi", "bebek", "burung-hantu", "domba", "gajah", "jangkrik", "kambing", "katak", "kucing", "kuda", "kuda-nil", "lebah", "monyet", "sapi", "serigala", "singa"]);
let animalAudio = null;
function playAnimalSound(a, btn) {
  stopSpeech();
  try {
    if (animalAudio) { animalAudio.pause(); animalAudio.currentTime = 0; }
    animalAudio = new Audio('https://cdn.littlelab.my.id/hewan/suara/' + a.id + '.mp3');
    if (btn) btn.classList.add('speaking');
    animalAudio.onended = () => btn && btn.classList.remove('speaking');
    animalAudio.onerror = () => btn && btn.classList.remove('speaking');
    animalAudio.play();
  } catch (e) {}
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
  dPron.innerHTML = `<span class="pron-ico" aria-hidden="true">💬</span> ` +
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

  dFact.textContent = a.fact[lang];
  const oldSoundBtn = document.getElementById('dSoundBtn');
  if (oldSoundBtn) oldSoundBtn.remove();
  if (ANIMAL_SOUNDS.has(a.id)) {
    const sb = document.createElement('button');
    sb.id = 'dSoundBtn';
    sb.type = 'button';
    sb.className = 'say';
    sb.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;width:fit-content;min-height:48px;padding:10px 22px;border-radius:999px;border:0;background:#ffc94f;color:#3a2a00;font:800 15px system-ui,sans-serif;cursor:pointer;margin:14px auto 4px';
    sb.innerHTML = '<span style="display:inline-flex;width:20px;height:20px;flex:0 0 auto">' + SAY_SVG.replace('<svg ', '<svg width="20" height="20" ') + '</span><span>' + (lang === 'id' ? 'Dengar suaranya' : 'Hear its sound') + '</span>';
    sb.setAttribute('aria-label', (lang === 'id' ? 'Dengar suara ' : 'Hear the sound of ') + main);
    sb.addEventListener('click', () => playAnimalSound(a, sb));
    dFact.after(sb);
  }

  const info = [[group.icon, group.label[lang]]].concat(a.info[lang]);
  dChips.innerHTML = info.map(([icon, text]) => `
    <span class="chip"><span class="chip-icon" aria-hidden="true">${icon}</span>${text}</span>`).join('');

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
/* Foto yang sama jadi siluet murni lewat filter brightness(0); */
/* tanpa gambar tambahan. Tanpa skor: semua tebakan dirayakan. */
/* ---------------------------------------------------------- */
function shadowPool() { return animalsOf(activeGroup); }

function pickShadowChoices(answer) {
  const pool = ANIMALS.filter((a) => a.id !== answer.id);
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

function newShadow() {
  const pool = shadowPool();
  let next = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1) {
    while (shadowAnimal && next.id === shadowAnimal.id) {
      next = pool[Math.floor(Math.random() * pool.length)];
    }
  }
  shadowAnimal = next;
  shadowChoices = pickShadowChoices(next);
  shadowRevealed = false;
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
  if (mode === 'bayangan' && shadowAnimal) renderShadow(true);
}

function renderShadow(keepResult) {
  if (!shadowAnimal) return;
  const t = T();
  shadowStageEl.classList.toggle('revealed', shadowRevealed);
  shadowImgEl.src = PHOTO(shadowAnimal);
  shadowImgEl.alt = shadowRevealed ? t.photoAlt(shadowAnimal.name[lang]) : '';
  shadowChoicesEl.innerHTML = shadowChoices.map((a) =>
    `<button class="shadow-choice" type="button" data-id="${a.id}">${a.name[lang]}</button>`).join('');
  shadowRevealEl.hidden = shadowRevealed;
  shadowNextEl.hidden = !shadowRevealed;
  shadowFactEl.hidden = !shadowRevealed;
  if (shadowRevealed) {
    shadowFactEl.textContent = shadowAnimal.fact[lang];
    if (!keepResult) shadowResultEl.textContent = t.shadowIni(shadowAnimal.name[lang]);
  } else if (!keepResult) {
    shadowResultEl.textContent = '';
    shadowFactEl.textContent = '';
  }
}

function revealShadow(message) {
  if (!shadowAnimal || shadowRevealed) return;
  shadowRevealed = true;
  renderShadow(true);
  shadowResultEl.textContent = message || T().shadowIni(shadowAnimal.name[lang]);
  speakName(shadowAnimal.name[lang], lang, null);
}

function setMode(next) {
  if (next === mode) return;
  mode = next;
  for (const tab of modeTabsEl.querySelectorAll('.mode-tab')) {
    const on = tab.dataset.mode === mode;
    tab.classList.toggle('on', on);
    tab.setAttribute('aria-selected', String(on));
  }
  const shadow = mode === 'bayangan';
  gridEl.hidden = shadow;
  shadowStageEl.hidden = !shadow;
  if (shadow && !shadowAnimal) newShadow();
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
  if (!chip || !shadowAnimal || shadowRevealed) return;
  if (chip.dataset.id === shadowAnimal.id) {
    revealShadow(T().shadowBetul(shadowAnimal.name[lang]));
  } else {
    shadowResultEl.textContent = T().shadowHmm;
    const correct = shadowChoicesEl.querySelector(`[data-id="${shadowAnimal.id}"]`);
    if (correct) correct.classList.add('pulse');
    setTimeout(() => revealShadow(), 900);
  }
});

/* ---------------------------------------------------------- */
/* 11. MULAI                                                  */
/* ---------------------------------------------------------- */
applyLang();
