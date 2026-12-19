'use strict';

var T = {
  id: {
    title: 'Halaman Cetak',
    subtitle: 'Pilih set, lalu cetak kartunya di kertas A4.',
    print: 'Cetak Kartu',
    themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap',
    parentTitle: 'Untuk orang tua',
    parentText: 'Cetak di kertas A4, lalu gunting mengikuti garis putus-putus. Kartunya bisa ditempel di dinding, dimainkan tebak nama, atau dibawa saat jalan-jalan. Untuk awet, tempel di karton atau laminasi.',
    sets: { hewan: 'Hewan', alfabet: 'Alfabet', angka: 'Angka', bentuk: 'Bentuk' }
  },
  en: {
    title: 'Printables',
    subtitle: 'Pick a set, then print the cards on A4 paper.',
    print: 'Print Cards',
    themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
    parentTitle: 'For parents',
    parentText: 'Print on A4 paper, then cut along the dashed lines. Stick the cards on the wall, play name-guessing, or take them on a walk. For durability, glue them on cardboard or laminate them.',
    sets: { hewan: 'Animals', alfabet: 'Alphabet', angka: 'Numbers', bentuk: 'Shapes' }
  }
};

var ANIMALS = [
  ['kucing', 'Kucing', 'Cat'], ['anjing', 'Anjing', 'Dog'], ['ayam', 'Ayam', 'Chicken'],
  ['sapi', 'Sapi', 'Cow'], ['kambing', 'Kambing', 'Goat'], ['bebek', 'Bebek', 'Duck'],
  ['kuda', 'Kuda', 'Horse'], ['domba', 'Domba', 'Sheep'], ['kelinci', 'Kelinci', 'Rabbit'],
  ['singa', 'Singa', 'Lion'], ['gajah', 'Gajah', 'Elephant'], ['jerapah', 'Jerapah', 'Giraffe']
];
var NUMBERS = [
  ['1', 'Satu', 'One'], ['2', 'Dua', 'Two'], ['3', 'Tiga', 'Three'], ['4', 'Empat', 'Four'],
  ['5', 'Lima', 'Five'], ['6', 'Enam', 'Six'], ['7', 'Tujuh', 'Seven'], ['8', 'Delapan', 'Eight'],
  ['9', 'Sembilan', 'Nine'], ['10', 'Sepuluh', 'Ten']
];
var LETTERS = [
  ["A", "a", "Apel", "Apple"],
  ["B", "b", "Bola", "Ball"],
  ["C", "c", "Ceri", "Cherry"],
  ["D", "d", "Donat", "Donut"],
  ["E", "e", "Elang", "Eagle"],
  ["F", "f", "Flamingo", "Flamingo"],
  ["G", "g", "Gitar", "Guitar"],
  ["H", "h", "Hati", "Heart"],
  ["I", "i", "Iguana", "Iguana"],
  ["J", "j", "Jaket", "Jacket"],
  ["K", "k", "Koala", "Koala"],
  ["L", "l", "Lampu", "Lamp"],
  ["M", "m", "Monyet", "Monkey"],
  ["N", "n", "Nugget", "Nugget"],
  ["O", "o", "Oranye", "Orange"],
  ["P", "p", "Pensil", "Pencil"],
  ["Q", "q", "Quran", "Quran"],
  ["R", "r", "Robot", "Robot"],
  ["S", "s", "Sepatu", "Shoe"],
  ["T", "t", "Tomat", "Tomato"],
  ["U", "u", "Unicorn", "Unicorn"],
  ["V", "v", "Vas", "Vase"],
  ["W", "w", "Wafel", "Waffle"],
  ["X", "x", "Xilofon", "Xylophone"],
  ["Y", "y", "Yoyo", "Yo-yo"],
  ["Z", "z", "Zebra", "Zebra"]
];
var SHAPES = [
  {
    name: ["Lingkaran", "Circle"], example: ["Roda", "Wheel"], fill: "#ffd479",
    art: "<circle class=\"fill\" cx=\"60\" cy=\"60\" r=\"42\" /><path class=\"shine\" d=\"M35 46c5-10 14-17 25-19\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"60\" cy=\"60\" r=\"41\" fill=\"#3f4a75\" stroke=\"var(--ink)\" stroke-width=\"4\" /><circle cx=\"60\" cy=\"60\" r=\"25\" fill=\"#8ed1ff\" stroke=\"var(--ink)\" stroke-width=\"4\" /><path d=\"M60 35v50M35 60h50\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\" stroke-linecap=\"round\" /><circle cx=\"60\" cy=\"60\" r=\"7\" fill=\"#ffd479\" stroke=\"var(--ink)\" stroke-width=\"3\" /></svg>"
  },
  {
    name: ["Persegi", "Square"], example: ["Kotak", "Box"], fill: "#8ed1ff",
    art: "<rect class=\"fill\" x=\"22\" y=\"22\" width=\"76\" height=\"76\" rx=\"8\" /><path class=\"shine\" d=\"M35 36h22\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"26\" y=\"40\" width=\"68\" height=\"64\" rx=\"7\" fill=\"#8ed1ff\" stroke=\"var(--ink)\" stroke-width=\"4\" /><rect x=\"20\" y=\"25\" width=\"80\" height=\"20\" rx=\"6\" fill=\"#ffd479\" stroke=\"var(--ink)\" stroke-width=\"4\" /><rect x=\"54\" y=\"25\" width=\"12\" height=\"79\" fill=\"#ff8fa3\" stroke=\"var(--ink)\" stroke-width=\"3\" /><path d=\"M60 25c-12-14-26-9-20 0 4 5 12 4 20 0Zm0 0c12-14 26-9 20 0-4 5-12 4-20 0Z\" fill=\"#ff8fa3\" stroke=\"var(--ink)\" stroke-width=\"3\" stroke-linejoin=\"round\" /></svg>"
  },
  {
    name: ["Segitiga", "Triangle"], example: ["Atap", "Roof"], fill: "#7ee0b2",
    art: "<path class=\"fill\" d=\"M60 18 102 96H18Z\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"30\" y=\"66\" width=\"60\" height=\"38\" rx=\"5\" fill=\"#ffd479\" stroke=\"var(--ink)\" stroke-width=\"4\" /><path d=\"M14 66 60 22l46 44Z\" fill=\"#ff9d76\" stroke=\"var(--ink)\" stroke-width=\"4\" stroke-linejoin=\"round\" /><rect x=\"51\" y=\"79\" width=\"18\" height=\"25\" rx=\"3\" fill=\"#8ed1ff\" stroke=\"var(--ink)\" stroke-width=\"3\" /></svg>"
  },
  {
    name: ["Persegi Panjang", "Rectangle"], example: ["Pintu", "Door"], fill: "#ff9d76",
    art: "<rect class=\"fill\" x=\"14\" y=\"34\" width=\"92\" height=\"52\" rx=\"8\" /><path class=\"shine\" d=\"M28 47h24\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"38\" y=\"16\" width=\"44\" height=\"88\" rx=\"6\" fill=\"#ff9d76\" stroke=\"var(--ink)\" stroke-width=\"4\" /><rect x=\"45\" y=\"26\" width=\"30\" height=\"28\" rx=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\" /><rect x=\"45\" y=\"62\" width=\"30\" height=\"30\" rx=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\" /><circle cx=\"73\" cy=\"60\" r=\"3.5\" fill=\"#ffd479\" stroke=\"var(--ink)\" stroke-width=\"2.5\" /></svg>"
  },
  {
    name: ["Oval", "Oval"], example: ["Telur", "Egg"], fill: "#c3b5ff",
    art: "<ellipse class=\"fill\" cx=\"60\" cy=\"60\" rx=\"48\" ry=\"33\" /><path class=\"shine\" d=\"M31 51c4-8 11-13 20-15\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"62\" rx=\"33\" ry=\"43\" fill=\"#fff3df\" stroke=\"var(--ink)\" stroke-width=\"4\" /><path d=\"M42 42c4-9 11-14 19-15\" fill=\"none\" stroke=\"#ffd479\" stroke-width=\"5\" stroke-linecap=\"round\" /><circle cx=\"77\" cy=\"74\" r=\"3\" fill=\"#ffd479\" opacity=\".85\" /><circle cx=\"49\" cy=\"82\" r=\"2.4\" fill=\"#ffd479\" opacity=\".75\" /></svg>"
  },
  {
    name: ["Bintang", "Star"], example: ["Bintang Laut", "Starfish"], fill: "#ffd479",
    art: "<path class=\"fill\" d=\"M60 14 73.8 43.6 106 48 82.5 70.5 88 102 60 87 32 102 37.5 70.5 14 48 46.2 43.6Z\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M60 17 73 45 104 49 81 70 87 101 60 86 33 101 39 70 16 49 47 45Z\" fill=\"#ff9d76\" stroke=\"var(--ink)\" stroke-width=\"9\" stroke-linejoin=\"round\" /><path d=\"M60 17 73 45 104 49 81 70 87 101 60 86 33 101 39 70 16 49 47 45Z\" fill=\"#ff9d76\" stroke=\"none\" /><circle cx=\"50\" cy=\"54\" r=\"3\" fill=\"var(--ink)\" /><circle cx=\"70\" cy=\"54\" r=\"3\" fill=\"var(--ink)\" /><path d=\"M53 65c4 4 10 4 14 0\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\" stroke-linecap=\"round\" /></svg>"
  },
  {
    name: ["Hati", "Heart"], example: ["Daun", "Leaf"], fill: "#ff8fa3",
    art: "<path class=\"fill\" d=\"M60 102C29 81 15 62 15 44 15 27 27 17 42 17c8 0 14 4 18 10 4-6 10-10 18-10 15 0 27 10 27 27 0 18-14 37-45 58Z\" /><path class=\"shine\" d=\"M30 34c4-5 9-7 15-6\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M60 104C54 94 24 80 24 52 24 34 37 20 56 20c6 0 11 2 16 6 5-4 10-6 16-6 19 0 32 14 32 32 0 28-30 42-36 52-2 4-8 4-10 0Z\" fill=\"#7ee0b2\" stroke=\"var(--ink)\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M60 104c-2-16-2-34 0-52\" fill=\"none\" stroke=\"#1f6b4a\" stroke-width=\"4\" stroke-linecap=\"round\" /><path d=\"M60 82 40 68M60 70 43 56M60 82l20-14M60 70l17-14\" fill=\"none\" stroke=\"#1f6b4a\" stroke-width=\"3.4\" stroke-linecap=\"round\" /></svg>"
  },
  {
    name: ["Setengah Lingkaran", "Semicircle"], example: ["Semangka", "Watermelon"], fill: "#a7e26e",
    art: "<path class=\"fill\" d=\"M12 82A48 48 0 0 1 108 82Z\" /><path class=\"shine\" d=\"M33 75c4-16 15-28 31-31\" />",
    exampleArt: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M14 78a46 46 0 0 1 92 0Z\" fill=\"#ff5d73\" stroke=\"var(--ink)\" stroke-width=\"4\" stroke-linejoin=\"round\" /><path d=\"M14 78a46 46 0 0 1 92 0\" fill=\"none\" stroke=\"#5fcf6a\" stroke-width=\"10\" stroke-linecap=\"round\" /><path d=\"M22 78a38 38 0 0 1 76 0\" fill=\"none\" stroke=\"#fff6e5\" stroke-width=\"4\" /><ellipse cx=\"48\" cy=\"58\" rx=\"3.2\" ry=\"4.4\" fill=\"var(--ink)\" transform=\"rotate(-20 48 58)\" /><ellipse cx=\"70\" cy=\"62\" rx=\"3.2\" ry=\"4.4\" fill=\"var(--ink)\" transform=\"rotate(18 70 62)\" /><ellipse cx=\"60\" cy=\"44\" rx=\"3.2\" ry=\"4.4\" fill=\"var(--ink)\" /></svg>"
  }
];

var lang = 'en';
var theme = 'light';
try {
  lang = localStorage.getItem('littlelab.lang') === 'id' ? 'id' : 'en';
  theme = localStorage.getItem('littlelab.theme') === 'dark' ? 'dark' : 'light';
} catch (e) { /* abaikan */ }
var currentSet = 'hewan';

function $(id) { return document.getElementById(id); }

var STAR = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
  '<path d="M32 6.5 39.7 22.2 57 24.7 44.5 36.9 47.5 54.1 32 46 16.5 54.1 19.5 36.9 7 24.7 24.3 22.2Z" /></svg>';

function cardHTML(set) {
  var out = '';
  if (set === 'hewan') {
    ANIMALS.forEach(function (a) {
      var main = lang === 'id' ? a[1] : a[2];
      var sub = lang === 'id' ? a[2] : a[1];
      out += '<div class="card"><img src="https://cdn.littlelab.my.id/hewan/img/' + a[0] + '.jpg" alt="' + main + '" loading="lazy" /><div class="name">' + main + '</div><div class="sub">' + sub + '</div></div>';
    });
  } else if (set === 'alfabet') {
    LETTERS.forEach(function (l, i) {
      var hue = Math.round((i * 360) / LETTERS.length);
      var main = lang === 'id' ? l[2] : l[3];
      var sub = lang === 'id' ? l[3] : l[2];
      out += '<div class="card letter-card" style="--h:' + hue + '">' +
        '<div class="art"><svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#art-' + l[1] + '"></use></svg></div>' +
        '<div class="glyphs"><span class="glyph">' + l[0] + '</span><span class="lower">' + l[1] + '</span></div>' +
        '<div class="name">' + main + '</div><div class="sub">' + sub + '</div></div>';
    });
  } else if (set === 'angka') {
    NUMBERS.forEach(function (n) {
      var main = lang === 'id' ? n[1] : n[2];
      var sub = lang === 'id' ? n[2] : n[1];
      var stars = '';
      for (var k = 0; k < parseInt(n[0], 10); k++) stars += '<span class="star">' + STAR + '</span>';
      out += '<div class="card number-card"><div class="big">' + n[0] + '</div>' +
        '<div class="stars">' + stars + '</div>' +
        '<div class="name">' + main + '</div><div class="sub">' + sub + '</div></div>';
    });
  } else if (set === 'bentuk') {
    SHAPES.forEach(function (s) {
      var main = lang === 'id' ? s.name[0] : s.name[1];
      var sub = lang === 'id' ? s.name[1] : s.name[0];
      var ex = lang === 'id' ? s.example[0] : s.example[1];
      var exSub = lang === 'id' ? s.example[1] : s.example[0];
      out += '<div class="card shape-card" style="--shape-fill:' + s.fill + '">' +
        '<div class="shape-arts">' +
        '<span class="shape-art"><svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + s.art + '</svg></span>' +
        '<span class="shape-art example-art">' + s.exampleArt + '</span>' +
        '</div>' +
        '<div class="name">' + main + '</div><div class="sub">' + sub + '</div>' +
        '<div class="example">' + ex + ' · ' + exSub + '</div></div>';
    });
  }
  return out;
}

function render() {
  var t = T[lang];
  document.documentElement.lang = lang;
  $('title').textContent = t.title;
  $('subtitle').textContent = t.subtitle;
  $('printLabel').textContent = t.print;
  $('parentTitle').textContent = t.parentTitle;
  $('parentText').textContent = t.parentText;
  var picker = $('picker');
  picker.innerHTML = '';
  Object.keys(t.sets).forEach(function (key) {
    var b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.textContent = t.sets[key];
    b.setAttribute('aria-pressed', key === currentSet ? 'true' : 'false');
    b.addEventListener('click', function () { currentSet = key; render(); });
    picker.appendChild(b);
  });
  $('grid').innerHTML = cardHTML(currentSet);
  var lbs = document.querySelectorAll('#langSwitch .lang-btn');
  for (var i = 0; i < lbs.length; i++) {
    var on = lbs[i].getAttribute('data-lang') === lang;
    lbs[i].classList.toggle('on', on);
    lbs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
  }
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $('btnTheme').setAttribute('aria-label', theme === 'dark' ? T[lang].themeToLight : T[lang].themeToDark);
}

$('btnTheme').addEventListener('click', function () {
  theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('littlelab.theme', theme); } catch (e) { /* abaikan */ }
  applyTheme();
});
document.getElementById('langSwitch').addEventListener('click', function (e) {
  var b = e.target.closest('[data-lang]');
  if (!b) return;
  lang = b.getAttribute('data-lang');
  try { localStorage.setItem('littlelab.lang', lang); } catch (err) { /* abaikan */ }
  render();
  applyTheme();
});
$('btnPrint').addEventListener('click', function () { window.print(); });

applyTheme();
render();
