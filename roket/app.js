'use strict';
/* Petualangan Roket · adaptasi file asli Fahrur (little_lab_space_exploration.html).
   Desain & permainan dipertahankan; gambar planet dari ../solar/img/,
   emoji -> SVG, tanpa Tailwind/Google Fonts. */

var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4L2.6 9.4l6.5-.9Z" fill="#fde047" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/></svg>';
var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var UI_TEXT = {
  id: {
    hint: 'Ketuk planet mana saja untuk menerbangkan roket!',
    hintAllDone: 'Semua planet sudah dijelajahi! Ketuk untuk bermain lagi.',
    badge: 'Planet Ditemukan!',
    badgeVisited: 'Sudah Dikunjungi',
    speak: 'Dengar Suara',
    speaking: 'Membacakan...',
    close: 'Terbang Lagi',
    winTitle: 'Hebat Sekali!',
    winDesc: 'Kamu sudah menjelajahi semua 10 tempat di luar angkasa!',
    playAgain: 'Main Lagi',
    distHere: 'sudah di sini!',
    distVeryClose: 'dekat sekali!',
    distClose: 'dekat!',
    distBitFar: 'agak jauh!',
    distFar: 'jauh!',
    distVeryFar: 'sangat jauh!',
    distSuperFar: 'sangat-sangat jauh!',
    distFlown: 'Sudah terbang kira-kira',
    distOf: 'dari'
  },
  en: {
    hint: 'Tap any planet to fly your rocket there!',
    hintAllDone: 'All planets explored! Tap any planet to visit again.',
    badge: 'Planet Discovered!',
    badgeVisited: 'Already Visited',
    speak: 'Listen',
    speaking: 'Speaking...',
    close: 'Fly Again',
    winTitle: 'Awesome Job!',
    winDesc: 'You explored all 10 places in outer space!',
    playAgain: 'Play Again',
    distHere: 'already here!',
    distVeryClose: 'very close!',
    distClose: 'close!',
    distBitFar: 'a bit far!',
    distFar: 'far!',
    distVeryFar: 'very far!',
    distSuperFar: 'super, super far!',
    distFlown: 'Flown about',
    distOf: 'of'
  }
};

/* Gambar memakai aset app Tata Surya (../solar/img/) */
var PLANETS = [
  { id: 'sun', img: '../solar/img/sun.webp', round: false, dist: 0, kmSun: 0,
    name: { id: 'Matahari', en: 'The Sun' },
    fact: { id: 'Bola api raksasa yang memberi cahaya dan rasa hangat untuk kita semua!',
            en: 'A giant glowing ball that gives us light and keeps us warm!' },
    glow: 'drop-shadow(0 0 22px rgba(251,191,36,.75))',
    x: 50, y: 11, size: 70, floatDur: 4.5, floatDelay: 0 },
  { id: 'mercury', img: '../solar/img/mercury.jpg', round: true, dist: 1, kmSun: 57900000,
    name: { id: 'Merkurius', en: 'Mercury' },
    fact: { id: 'Planet paling kecil dan paling dekat dengan Matahari. Cepat sekali mengelilinginya!',
            en: 'The smallest planet and the closest to the Sun. It races around it very fast!' },
    glow: 'drop-shadow(0 0 14px rgba(203,213,225,.5))',
    x: 15, y: 16, size: 42, floatDur: 3.6, floatDelay: 0.3 },
  { id: 'venus', img: '../solar/img/venus.jpg', round: true, dist: 2, kmSun: 108200000,
    name: { id: 'Venus', en: 'Venus' },
    fact: { id: 'Planet paling terang di langit! Ia bersembunyi di balik awan yang tebal.',
            en: 'The brightest planet in the sky! It hides behind thick clouds.' },
    glow: 'drop-shadow(0 0 16px rgba(253,224,71,.55))',
    x: 85, y: 16, size: 52, floatDur: 4.0, floatDelay: 0.7 },
  { id: 'earth', img: '../solar/img/earth.jpg', round: true, dist: 3, kmSun: 149600000,
    name: { id: 'Bumi', en: 'Earth' },
    fact: { id: 'Rumah kita tercinta! Penuh laut biru, pohon hijau, dan teman-teman.',
            en: 'Our lovely home! Full of blue oceans, green trees, and friends.' },
    glow: 'drop-shadow(0 0 16px rgba(56,189,248,.55))',
    x: 17, y: 38, size: 58, floatDur: 4.1, floatDelay: 0.4 },
  { id: 'moon', img: '../solar/img/moon.jpg', round: true, dist: 3.2, kmSun: 149600000,
    name: { id: 'Bulan', en: 'The Moon' },
    fact: { id: 'Teman setia Bumi di malam hari yang bersinar lembut!',
            en: 'Earth’s night-time buddy that glows softly in the dark sky!' },
    glow: 'drop-shadow(0 0 16px rgba(226,232,240,.6))',
    x: 40, y: 33, size: 40, floatDur: 3.8, floatDelay: 0.9 },
  { id: 'mars', img: '../solar/img/mars.jpg', round: true, dist: 4, kmSun: 227900000,
    name: { id: 'Mars', en: 'Mars' },
    fact: { id: 'Si Planet Merah! Punya gunung tertinggi yang super besar.',
            en: 'The Red Planet! It has the tallest mountain in the solar system.' },
    glow: 'drop-shadow(0 0 16px rgba(249,115,22,.5))',
    x: 65, y: 35, size: 50, floatDur: 4.3, floatDelay: 0.2 },
  { id: 'jupiter', img: '../solar/img/jupiter.jpg', round: true, dist: 6, kmSun: 778500000,
    name: { id: 'Jupiter', en: 'Jupiter' },
    fact: { id: 'Planet paling besar! Seperti kakak raksasa di luar angkasa.',
            en: 'The biggest planet! Like a giant friendly big brother in space.' },
    glow: 'drop-shadow(0 0 18px rgba(253,186,116,.45))',
    x: 86, y: 44, size: 66, floatDur: 4.8, floatDelay: 0.6 },
  { id: 'saturn', img: '../solar/img/saturn.png', round: false, wide: true, dist: 7.5, kmSun: 1434000000,
    name: { id: 'Saturnus', en: 'Saturn' },
    fact: { id: 'Punya cincin cantik dari es yang berkilau seperti mahkota!',
            en: 'It wears a shiny ring made of ice that sparkles like a crown!' },
    glow: 'drop-shadow(0 0 16px rgba(250,204,21,.5))',
    x: 18, y: 64, size: 66, floatDur: 4.4, floatDelay: 1.1 },
  { id: 'uranus', img: '../solar/img/uranus.jpg', round: true, dist: 9, kmSun: 2871000000,
    name: { id: 'Uranus', en: 'Uranus' },
    fact: { id: 'Planet biru kehijauan yang miring, seperti bola yang menggelinding!',
            en: 'A blue-green planet tipped on its side, like a rolling ball!' },
    glow: 'drop-shadow(0 0 16px rgba(94,234,212,.55))',
    x: 48, y: 60, size: 54, floatDur: 4.6, floatDelay: 0.5 },
  { id: 'neptune', img: '../solar/img/neptune.jpg', round: true, dist: 10, kmSun: 4495000000,
    name: { id: 'Neptunus', en: 'Neptune' },
    fact: { id: 'Planet paling jauh dari Matahari! Biru tua dengan angin yang sangat kencang.',
            en: 'The farthest planet from the Sun! Deep blue with very strong winds.' },
    glow: 'drop-shadow(0 0 16px rgba(96,165,250,.6))',
    x: 78, y: 72, size: 54, floatDur: 4.7, floatDelay: 0.8 }
];

function planetImg(planet, px) {
  var w = planet.wide ? Math.round(px * 1.45) : px;
  return '<img src="' + planet.img + '" alt="" draggable="false" class="' +
    (planet.round ? 'round' : '') + '" style="width:' + w + 'px;height:' + px +
    'px;filter:' + planet.glow + '" />';
}

var currentLang = 'en';
try {
  var saved = localStorage.getItem('littlelab.lang');
  if (saved === 'id' || saved === 'en') currentLang = saved;
} catch (e) {}
var visitedPlanets = new Set();
var isFlying = false;
var activePlanet = null;
var celebrated = false;
var rocketPos = { x: 0, y: 0, angle: 0 };
var rocketDist = 3; /* mulai di Bumi */
var currentPlanet = null; /* planet tempat roket berada; diisi Bumi saat load */

var audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function tone(ctx, type, freq, start, dur, vol, freqEnd) {
  var osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, start + dur * 0.45);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(start); osc.stop(start + dur + 0.02);
}
function playWhooshSound(durationMs) {
  var ctx = getAudioCtx(); if (!ctx) return;
  var now = ctx.currentTime;
  var dur = Math.max(0.8, (durationMs || 1400) / 1000);
  var osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(620, now + dur * 0.4);
  osc.frequency.exponentialRampToValueAtTime(220, now + dur * 0.92);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(now); osc.stop(now + dur + 0.02);
}
function playArriveDing() {
  var ctx = getAudioCtx(); if (!ctx) return;
  var now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.50].forEach(function (f, i) {
    tone(ctx, 'triangle', f, now + i * 0.08, 0.45, 0.18);
  });
}
function playWinFanfare() {
  var ctx = getAudioCtx(); if (!ctx) return;
  var now = ctx.currentTime;
  var melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  var times = [0, 0.12, 0.24, 0.36, 0.54, 0.68];
  melody.forEach(function (f, i) { tone(ctx, 'triangle', f, now + times[i], 0.45, 0.2); });
}

function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  var el = document.getElementById('speak-label');
  if (el) el.textContent = UI_TEXT[currentLang].speak;
}
function speakCurrentPlanet() {
  if (!activePlanet || !('speechSynthesis' in window)) return;
  stopSpeech();
  var utter = new SpeechSynthesisUtterance(
    activePlanet.name[currentLang] + '. ' + activePlanet.fact[currentLang]);
  utter.lang = currentLang === 'id' ? 'id-ID' : 'en-US';
  utter.rate = 0.92; utter.pitch = 1.1;
  var el = document.getElementById('speak-label');
  utter.onstart = function () { if (el) el.textContent = UI_TEXT[currentLang].speaking; };
  utter.onend = utter.onerror = function () { if (el) el.textContent = UI_TEXT[currentLang].speak; };
  window.speechSynthesis.speak(utter);
}

function createStarfield() {
  var starfield = document.getElementById('starfield');
  for (var i = 0; i < 65; i++) {
    var star = document.createElement('div');
    star.className = 'star';
    var size = Math.random() * 3 + 1.5;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = (Math.random() * 100) + '%';
    star.style.top = (Math.random() * 100) + '%';
    star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
    star.style.setProperty('--delay', (Math.random() * 3) + 's');
    if (i % 7 === 0) star.style.background = '#fde68a';
    starfield.appendChild(star);
  }
}

function renderPlanets() {
  var layer = document.getElementById('planets-layer');
  layer.innerHTML = '';
  PLANETS.forEach(function (planet) {
    var isVisited = visitedPlanets.has(planet.id);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'planet-node';
    btn.style.left = planet.x + '%';
    btn.style.top = planet.y + '%';
    btn.style.setProperty('--float-dur', planet.floatDur + 's');
    btn.style.setProperty('--float-delay', planet.floatDelay + 's');
    btn.setAttribute('aria-label', planet.name[currentLang]);
    btn.onclick = function () { flyToPlanet(planet); };
    btn.innerHTML =
      '<div class="planet-art" style="width:' + (planet.wide ? Math.round(planet.size * 1.45) : planet.size) + 'px;height:' + planet.size + 'px;">' +
        (!isVisited ? '<div class="unvisited-halo"></div>' : '') +
        planetImg(planet, planet.size) +
        (isVisited ? '<div class="visited-badge">' + STAR_SVG + '</div>' : '') +
      '</div>' +
      '<span class="planet-label">' + planet.name[currentLang] + '</span>';
    layer.appendChild(btn);
  });
}

function updateProgressUI() {
  var count = visitedPlanets.size, total = PLANETS.length;
  document.getElementById('progress-text').textContent = count + '/' + total;
  var dots = document.getElementById('progress-dots');
  dots.innerHTML = '';
  PLANETS.forEach(function (p) {
    var dot = document.createElement('span');
    if (visitedPlanets.has(p.id)) dot.className = 'on';
    dots.appendChild(dot);
  });
  document.getElementById('hint-text').textContent =
    count === total ? UI_TEXT[currentLang].hintAllDone : UI_TEXT[currentLang].hint;
}

function earthPlanet() {
  for (var i = 0; i < PLANETS.length; i++) if (PLANETS[i].id === 'earth') return PLANETS[i];
  return PLANETS[0];
}
function sceneEl() { return document.getElementById('space-scene'); }
function arenaEl() { return document.getElementById('space-arena'); }
function centerScrollOn(x, smooth) {
  var arena = arenaEl();
  var max = Math.max(0, arena.scrollWidth - arena.clientWidth);
  var target = Math.max(0, Math.min(max, x - arena.clientWidth / 2));
  if (smooth && arena.scrollTo) arena.scrollTo({ left: target, behavior: 'smooth' });
  else arena.scrollLeft = target;
}
function tripKm(from, to) {
  if (!from || !to || from.id === to.id) return 0;
  var pair = [from.id, to.id].sort().join('-');
  if (pair === 'earth-moon') return 384400;
  return Math.abs((to.kmSun || 0) - (from.kmSun || 0));
}
function formatKm(km) {
  return Math.round(km).toLocaleString(currentLang === 'id' ? 'id-ID' : 'en-US');
}
function flightDistanceText(t) {
  if (!flightInfo) return '';
  var u = UI_TEXT[currentLang];
  var flown = flightInfo.totalKm * Math.max(0, Math.min(1, t));
  return u.distFlown + ' ' + formatKm(flown) + ' ' + u.distOf + ' ' +
    formatKm(flightInfo.totalKm) + ' km';
}
function placeRocketAtEarth() {
  var earth = earthPlanet();
  currentPlanet = earth;
  rocketDist = earth.dist;
  var rect = sceneEl().getBoundingClientRect();
  rocketPos.x = (earth.x / 100) * rect.width + 54;
  rocketPos.y = (earth.y / 100) * rect.height - 38;
  var el = document.getElementById('rocket');
  el.style.left = rocketPos.x + 'px';
  el.style.top = rocketPos.y + 'px';
  el.style.transform = 'translate(-50%,-50%) rotate(0deg)';
  centerScrollOn(rocketPos.x, false);
}

function spawnTrailParticle(x, y) {
  if (REDUCED) return;
  var arena = sceneEl();
  var p = document.createElement('div');
  p.className = 'trail-particle';
  var colors = ['#fde047', '#fb923c', '#38bdf8', '#f8fafc'];
  p.style.background = colors[Math.floor(Math.random() * colors.length)];
  var size = Math.random() * 10 + 5;
  p.style.width = size + 'px';
  p.style.height = size + 'px';
  p.style.left = (x + (Math.random() * 12 - 6)) + 'px';
  p.style.top = (y + (Math.random() * 12 - 6)) + 'px';
  arena.appendChild(p);
  setTimeout(function () { p.remove(); }, 650);
}

function spawnSpeedLine(angleDeg) {
  if (REDUCED) return;
  var arena = sceneEl();
  var rect = arena.getBoundingClientRect();
  var line = document.createElement('div');
  line.className = 'speed-line';
  line.style.left = (Math.random() * rect.width) + 'px';
  line.style.top = (Math.random() * rect.height) + 'px';
  line.style.setProperty('--line-angle', (angleDeg - 90) + 'deg');
  line.style.setProperty('--line-len', (60 + Math.random() * 90) + 'px');
  arena.appendChild(line);
  setTimeout(function () { line.remove(); }, 480);
}
function shakeArena() {
  if (REDUCED) return;
  var arena = document.getElementById('space-arena');
  arena.classList.remove('shake');
  void arena.offsetWidth;
  arena.classList.add('shake');
  setTimeout(function () { arena.classList.remove('shake'); }, 380);
}


function distanceLabel(gap) {
  var u = UI_TEXT[currentLang];
  if (gap <= 0.05) return u.distHere;
  if (gap <= 0.6) return u.distVeryClose;
  if (gap <= 1.6) return u.distClose;
  if (gap <= 3.2) return u.distBitFar;
  if (gap <= 5) return u.distFar;
  if (gap <= 7) return u.distVeryFar;
  return u.distSuperFar;
}
function flightEndImg(planet) {
  return '<img src="' + planet.img + '" alt="" draggable="false" class="' +
    (planet.round ? 'round' : '') + '" />';
}
var flightInfo = null;
function showFlightBanner(from, to, gap) {
  flightInfo = { from: from, to: to, gap: gap, totalKm: tripKm(from, to), t: 0 };
  document.getElementById('flight-text').textContent =
    from.name[currentLang] + ' \u2192 ' + to.name[currentLang] + ' \u00b7 ' + distanceLabel(gap);
  document.getElementById('flight-from').innerHTML = flightEndImg(from);
  document.getElementById('flight-to').innerHTML = flightEndImg(to);
  setFlightProgress(0);
  document.getElementById('flight-banner').classList.remove('hidden');
}
function setFlightProgress(t) {
  var pct = Math.round(Math.max(0, Math.min(1, t)) * 1000) / 10;
  document.getElementById('flight-fill').style.width = pct + '%';
  document.getElementById('flight-rocket').style.left = pct + '%';
  if (flightInfo) {
    flightInfo.t = Math.max(0, Math.min(1, t));
    document.getElementById('flight-distance').textContent = flightDistanceText(flightInfo.t);
  }
}
function hideFlightBanner() {
  flightInfo = null;
  document.getElementById('flight-banner').classList.add('hidden');
}

function flyToPlanet(planet) {
  if (isFlying) return;
  isFlying = true;
  var rect = sceneEl().getBoundingClientRect();
  var targetX = (planet.x / 100) * rect.width;
  var targetY = (planet.y / 100) * rect.height;
  var startX = rocketPos.x, startY = rocketPos.y;
  var dx = targetX - startX, dy = targetY - startY;
  var angleDeg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
  var rocketEl = document.getElementById('rocket');
  var rocketFire = document.getElementById('rocket-fire');
  var layer = document.getElementById('planets-layer');
  rocketFire.classList.remove('dim');

  /* Jarak dramatis: beda "jarak antariksa" + jarak di layar */
  var spaceGap = Math.abs(planet.dist - rocketDist);
  var screenGap = Math.hypot(dx, dy) / Math.max(rect.width, rect.height);
  var far = Math.min(1, spaceGap / 8 + screenGap * 0.35);
  var duration = Math.round(2600 + far * 3400); /* 2,6 dtk dekat -> 6 dtk jauh, pelan biar terasa perjalanannya */
  var origin = currentPlanet || earthPlanet();
  showFlightBanner(origin, planet, spaceGap);
  playWhooshSound(duration);

  function arrive() {
    rocketEl.style.left = targetX + 'px';
    rocketEl.style.top = targetY + 'px';
    rocketEl.style.transform = 'translate(-50%,-50%) rotate(' + angleDeg + 'deg) scale(1)';
    layer.style.transform = '';
    rocketPos = { x: targetX, y: targetY, angle: angleDeg };
    rocketDist = planet.dist;
    currentPlanet = planet;
    setFlightProgress(1);
    centerScrollOn(targetX, false);
    rocketFire.classList.add('dim');
    shakeArena();
    /* tunjukkan total jarak sebentar sebelum kartu fakta muncul */
    setTimeout(function () {
      hideFlightBanner();
      isFlying = false;
      onArrivePlanet(planet);
    }, REDUCED ? 350 : 850);
  }
  if (REDUCED) { arrive(); return; }

  shakeArena();
  /* lengkungan jalur: geser tegak lurus arah terbang */
  var len = Math.hypot(dx, dy) || 1;
  var bend = Math.min(90, len * 0.22) * (dx >= 0 ? 1 : -1);
  var perpX = -dy / len * bend, perpY = dx / len * bend;
  var startTime = performance.now(), lastParticle = 0, lastLine = 0;
  function animateFlight(now) {
    var t = Math.min((now - startTime) / duration, 1);
    var ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    var arc = Math.sin(Math.PI * ease);
    var currX = startX + dx * ease + perpX * arc;
    var currY = startY + dy * ease + perpY * arc;
    /* roket mengecil di tengah perjalanan, membesar lagi saat tiba */
    var scale = 1 - 0.45 * Math.sin(Math.PI * t);
    rocketEl.style.left = currX + 'px';
    rocketEl.style.top = currY + 'px';
    rocketEl.style.transform = 'translate(-50%,-50%) rotate(' + angleDeg + 'deg) scale(' + scale.toFixed(3) + ')';
    /* kamera menjauh saat berangkat, mendekat lagi saat tiba */
    var zoom = 1 - (0.10 + far * 0.14) * Math.sin(Math.PI * t);
    layer.style.transform = 'scale(' + zoom.toFixed(3) + ')';
    if (now - lastParticle > 18) {
      spawnTrailParticle(currX, currY);
      spawnTrailParticle(currX, currY);
      lastParticle = now;
    }
    if (now - lastLine > 55) { spawnSpeedLine(angleDeg); lastLine = now; }
    setFlightProgress(ease);
    centerScrollOn(currX, false);
    if (t < 1) requestAnimationFrame(animateFlight); else arrive();
  }
  requestAnimationFrame(animateFlight);
}

function onArrivePlanet(planet) {
  playArriveDing();
  var wasNew = !visitedPlanets.has(planet.id);
  visitedPlanets.add(planet.id);
  activePlanet = planet;
  renderPlanets();
  updateProgressUI();
  openModal(planet, wasNew);
}

function openModal(planet, isNew) {
  document.getElementById('modal-illustration').innerHTML = planetImg(planet, 118);
  document.getElementById('modal-title').textContent = planet.name[currentLang];
  document.getElementById('modal-subtitle').textContent =
    planet.name[currentLang === 'id' ? 'en' : 'id'];
  document.getElementById('modal-fact').textContent = planet.fact[currentLang];
  document.getElementById('badge-text').textContent =
    isNew ? UI_TEXT[currentLang].badge : UI_TEXT[currentLang].badgeVisited;
  document.getElementById('speak-label').textContent = UI_TEXT[currentLang].speak;
  document.getElementById('close-label').textContent = UI_TEXT[currentLang].close;
  document.getElementById('planet-modal').classList.remove('hidden');
}

function closeModal() {
  stopSpeech();
  document.getElementById('planet-modal').classList.add('hidden');
  if (visitedPlanets.size === PLANETS.length && !celebrated) {
    celebrated = true;
    showWinCelebration();
  }
}

function showWinCelebration() {
  playWinFanfare();
  launchConfetti();
  document.getElementById('win-title').textContent = UI_TEXT[currentLang].winTitle;
  document.getElementById('win-desc').textContent = UI_TEXT[currentLang].winDesc;
  document.getElementById('play-again-label').textContent = UI_TEXT[currentLang].playAgain;
  document.getElementById('win-modal').classList.remove('hidden');
}

function resetGame() {
  visitedPlanets.clear();
  celebrated = false;
  document.getElementById('win-modal').classList.add('hidden');
  renderPlanets();
  updateProgressUI();
  activePlanet = null;
  hideFlightBanner();
  placeRocketAtEarth();
}

function setLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  stopSpeech();
  document.getElementById('btn-id').classList.toggle('on', lang === 'id');
  document.getElementById('btn-en').classList.toggle('on', lang === 'en');
  updateProgressUI();
  renderPlanets();
  if (flightInfo) {
    document.getElementById('flight-text').textContent =
      flightInfo.from.name[lang] + ' \u2192 ' + flightInfo.to.name[lang] + ' \u00b7 ' + distanceLabel(flightInfo.gap);
    document.getElementById('flight-distance').textContent = flightDistanceText(flightInfo.t || 0);
  }
  if (activePlanet && !document.getElementById('planet-modal').classList.contains('hidden')) {
    document.getElementById('modal-title').textContent = activePlanet.name[lang];
    document.getElementById('modal-subtitle').textContent =
      activePlanet.name[lang === 'id' ? 'en' : 'id'];
    document.getElementById('modal-fact').textContent = activePlanet.fact[lang];
    document.getElementById('speak-label').textContent = UI_TEXT[lang].speak;
    document.getElementById('close-label').textContent = UI_TEXT[lang].close;
  }
}

function launchConfetti() {
  if (REDUCED) return;
  var canvas = document.getElementById('confetti-canvas');
  var ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  var colors = ['#fde047', '#fb7185', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
  var particles = [];
  for (var i = 0; i < 110; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: Math.random() * 10 + 6, h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: Math.random() * 3.5 + 2.5, vx: Math.random() * 2.5 - 1.25,
      rot: Math.random() * Math.PI * 2, rotSpeed: Math.random() * 0.15 - 0.075
    });
  }
  var frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.rot += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (++frames < 210) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(draw);
}

document.getElementById('btn-id').addEventListener('click', function () { setLanguage('id'); });
document.getElementById('btn-en').addEventListener('click', function () { setLanguage('en'); });
document.getElementById('btn-speak').addEventListener('click', speakCurrentPlanet);
document.getElementById('btn-close-modal').addEventListener('click', closeModal);
document.getElementById('btn-play-again').addEventListener('click', resetGame);
document.getElementById('win-stars').innerHTML = new Array(11).join(STAR_SVG);

window.addEventListener('load', function () {
  createStarfield();
  setLanguage(currentLang);
  placeRocketAtEarth();
});

window.addEventListener('resize', function () {
  if (isFlying) return;
  var el = document.getElementById('rocket');
  if (currentPlanet && currentPlanet.id !== 'earth') {
    var rect = sceneEl().getBoundingClientRect();
    rocketPos.x = (currentPlanet.x / 100) * rect.width;
    rocketPos.y = (currentPlanet.y / 100) * rect.height;
    el.style.left = rocketPos.x + 'px';
    el.style.top = rocketPos.y + 'px';
    centerScrollOn(rocketPos.x, false);
  } else {
    placeRocketAtEarth();
  }
});
