'use strict';

var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4L2.6 9.4l6.5-.9Z" fill="#fde047" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/></svg>';

function eye(x, y) {
  return '<circle cx="' + x + '" cy="' + y + '" r="4.6" fill="#fff"/><circle cx="' + (x + 1) + '" cy="' + y + '" r="2.4" fill="#0f172a"/>';
}

var ART = {
  clownfish: '<svg viewBox="0 0 120 90"><path d="M88 45 L112 26 Q106 45 112 64 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><ellipse cx="55" cy="45" rx="42" ry="30" fill="#f97316" stroke="#9a3412" stroke-width="3"/><path d="M42 17 Q52 45 42 73 L58 73 Q48 45 58 17 Z" fill="#fff"/><path d="M74 22 Q82 45 74 68 L86 62 Q80 45 86 28 Z" fill="#fff"/><path d="M52 58 Q64 66 58 78 Q46 72 52 58Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>' + eye(32, 40) + '<path d="M18 52 Q24 57 30 53" fill="none" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/></svg>',
  turtle: '<svg viewBox="0 0 120 90"><path d="M30 62 Q14 72 8 62 Q16 50 32 54Z" fill="#4ade80" stroke="#166534" stroke-width="3" stroke-linejoin="round"/><path d="M84 64 Q98 76 106 66 Q98 52 82 56Z" fill="#4ade80" stroke="#166534" stroke-width="3" stroke-linejoin="round"/><ellipse cx="58" cy="48" rx="40" ry="30" fill="#22c55e" stroke="#166534" stroke-width="3"/><ellipse cx="58" cy="48" rx="27" ry="19" fill="#86efac" stroke="#166534" stroke-width="2.5"/><path d="M58 29 L58 67 M36 38 Q58 48 80 38 M36 58 Q58 48 80 58" fill="none" stroke="#166534" stroke-width="2"/><circle cx="102" cy="38" r="12" fill="#4ade80" stroke="#166534" stroke-width="3"/>' + eye(105, 36) + '<path d="M104 45 Q108 48 112 44" fill="none" stroke="#14532d" stroke-width="2.2" stroke-linecap="round"/></svg>',
  dolphin: '<svg viewBox="0 0 140 90"><path d="M118 38 L136 24 Q132 42 138 54 L120 52Z" fill="#38bdf8" stroke="#075985" stroke-width="3" stroke-linejoin="round"/><path d="M14 52 Q30 22 76 20 Q112 20 124 42 Q110 64 66 66 Q30 66 14 52Z" fill="#38bdf8" stroke="#075985" stroke-width="3" stroke-linejoin="round"/><path d="M20 56 Q50 72 92 60 Q60 78 28 64Z" fill="#e0f2fe"/><path d="M66 20 Q72 6 86 8 Q80 20 76 24Z" fill="#0284c7" stroke="#075985" stroke-width="2.5" stroke-linejoin="round"/><path d="M58 62 Q52 78 38 80 Q46 64 52 58Z" fill="#0284c7" stroke="#075985" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 52 Q4 54 6 60 Q14 62 20 58Z" fill="#0284c7" stroke="#075985" stroke-width="2.5" stroke-linejoin="round"/>' + eye(34, 42) + '<path d="M16 58 Q24 62 32 58" fill="none" stroke="#0c4a6e" stroke-width="2.5" stroke-linecap="round"/></svg>',
  whale: '<svg viewBox="0 0 160 90"><path d="M132 40 L154 24 Q150 44 156 58 L134 54Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/><path d="M10 52 Q26 18 84 16 Q128 16 140 44 Q126 70 68 72 Q26 72 10 52Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/><path d="M16 58 Q60 80 118 62 Q76 84 30 68Z" fill="#dbeafe"/><path d="M30 64 Q32 74 40 76 M48 68 Q50 77 58 78 M66 70 Q68 78 76 78" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/><path d="M78 66 Q72 82 56 84 Q66 68 72 62Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/>' + eye(38, 42) + '<path d="M14 58 Q24 63 34 58" fill="none" stroke="#172554" stroke-width="2.5" stroke-linecap="round"/></svg>',
  octopus: '<svg viewBox="0 0 120 100"><path d="M28 58 Q16 78 26 90 Q36 80 38 66 M48 64 Q44 86 56 94 Q62 80 58 66 M72 64 Q76 86 88 92 Q94 78 84 62 M90 54 Q104 70 98 84 Q86 76 82 60" fill="none" stroke="#c026d3" stroke-width="11" stroke-linecap="round"/><path d="M24 56 Q24 14 60 12 Q96 14 96 56 Q96 70 60 70 Q24 70 24 56Z" fill="#e879f9" stroke="#86198f" stroke-width="3"/><circle cx="42" cy="30" r="5" fill="#f5d0fe"/><circle cx="76" cy="24" r="4" fill="#f5d0fe"/><circle cx="84" cy="42" r="4" fill="#f5d0fe"/>' + eye(47, 46) + eye(73, 46) + '<path d="M53 58 Q60 64 67 58" fill="none" stroke="#701a75" stroke-width="2.5" stroke-linecap="round"/></svg>',
  jellyfish: '<svg viewBox="0 0 120 110"><path d="M38 58 Q30 82 40 100 M54 62 Q50 88 58 104 M70 62 Q74 88 66 104 M84 56 Q92 80 82 98" fill="none" stroke="#f0abfc" stroke-width="6" stroke-linecap="round" opacity=".85"/><path d="M22 56 Q22 14 60 12 Q98 14 98 56 Q86 46 74 56 Q62 46 50 56 Q36 46 22 56Z" fill="rgba(240,171,252,.75)" stroke="#a21caf" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="34" rx="18" ry="12" fill="rgba(254,249,195,.85)"/><circle cx="38" cy="26" r="3.5" fill="#fef9c3"/><circle cx="82" cy="30" r="3.5" fill="#fef9c3"/>' + eye(48, 42) + eye(72, 42) + '<path d="M54 50 Q60 55 66 50" fill="none" stroke="#701a75" stroke-width="2.5" stroke-linecap="round"/></svg>',
  anglerfish: '<svg viewBox="0 0 130 95"><path d="M96 48 L120 30 Q114 48 120 66 Z" fill="#475569" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/><path d="M52 22 Q58 2 82 4" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/><circle cx="86" cy="5" r="8" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/><circle cx="86" cy="5" r="15" fill="rgba(254,249,195,.25)"/><ellipse cx="56" cy="52" rx="44" ry="32" fill="#64748b" stroke="#0f172a" stroke-width="3"/><path d="M62 74 Q70 88 84 86 Q76 72 68 68Z" fill="#475569" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 58 Q34 70 52 60 L46 70 L40 60 L33 70 L28 59 L21 67Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>' + eye(38, 42) + '</svg>',
  yeticrab: '<svg viewBox="0 0 130 95"><path d="M34 58 Q12 66 8 50 M38 70 Q16 82 10 70 M96 58 Q118 66 122 50 M92 70 Q114 82 120 70" fill="none" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/><circle cx="20" cy="36" r="14" fill="#f8fafc" stroke="#64748b" stroke-width="3"/><circle cx="110" cy="36" r="14" fill="#f8fafc" stroke="#64748b" stroke-width="3"/><path d="M14 28 Q20 36 14 44 M104 28 Q110 36 104 44" fill="none" stroke="#94a3b8" stroke-width="2.5"/><ellipse cx="65" cy="56" rx="36" ry="26" fill="#f8fafc" stroke="#64748b" stroke-width="3"/><path d="M38 44 Q46 36 54 44 M58 38 Q66 30 74 38 M78 44 Q86 36 92 44" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>' + eye(54, 54) + eye(76, 54) + '<path d="M58 66 Q65 71 72 66" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/></svg>'
};

var CREATURES = [
  { id: 'clownfish', depth: 10, y: 420, x: 30, big: false,
    name: { id: 'Ikan Badut', en: 'Clownfish' },
    fact: { id: 'Ikan badut tinggal di terumbu karang yang dangkal dan hangat, dekat permukaan laut.',
            en: 'Clownfish live in shallow, warm coral reefs, close to the surface of the sea.' } },
  { id: 'turtle', depth: 30, y: 760, x: 70, big: false,
    name: { id: 'Penyu Laut', en: 'Sea Turtle' },
    fact: { id: 'Penyu bernapas dengan paru-paru, jadi ia naik ke permukaan untuk mengambil udara.',
            en: 'Sea turtles breathe air with lungs, so they swim up to the surface to breathe.' } },
  { id: 'dolphin', depth: 50, y: 1100, x: 32, big: true,
    name: { id: 'Lumba-lumba', en: 'Dolphin' },
    fact: { id: 'Lumba-lumba juga bernapas di permukaan. Ia menyelam untuk mencari ikan, lalu melompat lagi.',
            en: 'Dolphins breathe at the surface too. They dive down to find fish, then leap back up.' } },
  { id: 'whale', depth: 100, y: 1440, x: 58, big: true,
    name: { id: 'Paus Biru', en: 'Blue Whale' },
    fact: { id: 'Paus biru hewan paling besar di Bumi. Ia bernapas di permukaan dan menyelam untuk makan.',
            en: 'The blue whale is the biggest animal on Earth. It breathes at the surface and dives to feed.' } },
  { id: 'octopus', depth: 300, y: 1900, x: 30, big: false,
    name: { id: 'Gurita Laut Dalam', en: 'Deep-Sea Octopus' },
    fact: { id: 'Di zona senja cahaya matahari tinggal sedikit. Gurita punya delapan lengan lentur.',
            en: 'In the twilight zone only a little sunlight is left. An octopus has eight bendy arms.' } },
  { id: 'jellyfish', depth: 800, y: 2320, x: 68, big: false,
    name: { id: 'Ubur-ubur Menyala', en: 'Glowing Jellyfish' },
    fact: { id: 'Ubur-ubur ini membuat cahayanya sendiri, seperti lampu kecil di laut yang gelap.',
            en: 'This jellyfish makes its own light, like a little lamp in the dark sea.' } },
  { id: 'anglerfish', depth: 2000, y: 2820, x: 32, big: false,
    name: { id: 'Ikan Pemancing', en: 'Anglerfish' },
    fact: { id: 'Di sini gelap sekali. Ikan pemancing membawa lentera menyala di atas kepalanya.',
            en: 'It is very dark down here. The anglerfish carries a glowing lantern above its head.' } },
  { id: 'yeticrab', depth: 2500, y: 3260, x: 60, big: false,
    name: { id: 'Kepiting Yeti', en: 'Yeti Crab' },
    fact: { id: 'Kepiting yeti tinggal dekat sumber air panas di dasar laut. Capitnya berbulu seperti sarung tangan.',
            en: 'Yeti crabs live near hot vents on the sea floor. Their claws are furry, like mittens.' } }
];

var TEXT = {
  id: {
    hint: 'Ketuk hewan laut untuk menyelam ke sana!',
    depth: function (m, zone) { return 'Kedalaman kira-kira ' + fmt(m) + ' m · ' + zone; },
    zones: ['Zona Cahaya', 'Zona Senja', 'Zona Laut Dalam'],
    zoneLabels: ['Zona Cahaya · 0 sampai 200 m', 'Zona Senja · 200 sampai 1.000 m', 'Zona Laut Dalam · 1.000 sampai 4.000 m'],
    depthChip: function (m) { return 'Kira-kira ' + fmt(m) + ' m di bawah permukaan'; },
    speak: 'Dengar suaranya', cont: 'Lanjut menyelam',
    finishTitle: 'Hebat, penjelajah laut!',
    finishText: 'Kamu sudah bertemu semua hewan, dari terumbu karang yang terang sampai dasar laut yang gelap.',
    again: 'Main lagi'
  },
  en: {
    hint: 'Tap a sea animal to dive there!',
    depth: function (m, zone) { return 'Depth about ' + fmt(m) + ' m · ' + zone; },
    zones: ['Sunlight Zone', 'Twilight Zone', 'Midnight Zone'],
    zoneLabels: ['Sunlight Zone · 0 to 200 m', 'Twilight Zone · 200 to 1,000 m', 'Midnight Zone · 1,000 to 4,000 m'],
    depthChip: function (m) { return 'About ' + fmt(m) + ' m below the surface'; },
    speak: 'Hear it', cont: 'Keep diving',
    finishTitle: 'Great job, sea explorer!',
    finishText: 'You met every animal, from the bright coral reef all the way to the dark sea floor.',
    again: 'Play again'
  }
};

var lang = 'en';
try { lang = localStorage.getItem('littlelab.lang') === 'id' ? 'id' : 'en'; } catch (e) {}
var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var sea = document.getElementById('sea');
var scene = document.getElementById('sea-scene');
var sub = document.getElementById('submarine');
var layer = document.getElementById('creatures-layer');
var found = {};
var foundCount = 0;
var current = null;
var diving = false;
var subPos = { x: 50, y: 170, depth: 0 };
var rafId = null;

function fmt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'id' ? '.' : ',');
}
function zoneOf(depth) { return depth < 200 ? 0 : (depth < 1000 ? 1 : 2); }

function renderDepth() {
  var t = TEXT[lang];
  document.getElementById('depth-text').textContent = t.depth(subPos.depth, t.zones[zoneOf(subPos.depth)]);
  document.getElementById('depth-fill').style.width = (Math.sqrt(Math.min(subPos.depth, 4000) / 4000) * 100) + '%';
}
function placeSub() {
  sub.style.left = subPos.x + '%';
  sub.style.top = subPos.y + 'px';
}
function centerOnSub() {
  var target = subPos.y - sea.clientHeight / 2;
  sea.scrollTop = Math.max(0, Math.min(target, scene.offsetHeight - sea.clientHeight));
}
function renderProgress() {
  document.getElementById('progress-text').textContent = foundCount + '/' + CREATURES.length;
  var dots = document.getElementById('progress-dots');
  dots.innerHTML = '';
  CREATURES.forEach(function (c) {
    var s = document.createElement('span');
    if (found[c.id]) s.className = 'on';
    dots.appendChild(s);
  });
}

function buildCreatures() {
  layer.innerHTML = '';
  CREATURES.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'creature' + (c.big ? ' big' : '') + (found[c.id] ? ' found' : '');
    b.style.left = c.x + '%';
    b.style.top = c.y + 'px';
    b.style.animationDelay = (i * 0.55) + 's';
    b.setAttribute('aria-label', c.name[lang]);
    b.innerHTML = '<span class="cstar">' + STAR_SVG + '</span>' + ART[c.id] +
      '<span class="cname">' + c.name[lang] + '</span>';
    b.addEventListener('click', function () { diveTo(c); });
    layer.appendChild(b);
  });
}

function buildBubbles() {
  var wrap = document.getElementById('bubbles');
  wrap.innerHTML = '';
  if (reduced) return;
  for (var i = 0; i < 42; i++) {
    var b = document.createElement('span');
    b.className = 'bubble';
    var size = 5 + Math.random() * 13;
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = (Math.random() * 96) + '%';
    b.style.top = (120 + Math.random() * 3300) + 'px';
    b.style.animationDuration = (5 + Math.random() * 6) + 's';
    b.style.animationDelay = (-Math.random() * 8) + 's';
    wrap.appendChild(b);
  }
}

function diveTo(c) {
  if (diving) return;
  diving = true;
  current = c;
  var startX = subPos.x, startY = subPos.y, startD = subPos.depth;
  var endX = c.x < 50 ? c.x + 24 : c.x - 24;
  var endY = c.y - 6;
  sub.classList.toggle('flip', endX > c.x);
  var dist = Math.abs(endY - startY);
  var duration = reduced ? 60 : Math.round(2800 + Math.min(dist / 3200, 1) * 2200);
  var t0 = null;
  function step(now) {
    if (!t0) t0 = now;
    var t = Math.min((now - t0) / duration, 1);
    var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    subPos.x = startX + (endX - startX) * e;
    subPos.y = startY + (endY - startY) * e + Math.sin(t * Math.PI * 3) * 7 * (1 - t);
    subPos.depth = startD + (c.depth - startD) * e;
    placeSub();
    renderDepth();
    centerOnSub();
    if (t < 1) { rafId = requestAnimationFrame(step); }
    else { diving = false; arrive(c); }
  }
  rafId = requestAnimationFrame(step);
}

function arrive(c) {
  if (!found[c.id]) { found[c.id] = true; foundCount++; renderProgress(); buildCreatures(); }
  playChime();
  showFact(c);
}

function showFact(c) {
  var t = TEXT[lang];
  document.getElementById('fact-art').innerHTML = ART[c.id];
  document.getElementById('fact-name').textContent = c.name[lang];
  document.getElementById('fact-depth').textContent = t.depthChip(c.depth);
  document.getElementById('fact-text').textContent = c.fact[lang];
  document.getElementById('speak-label').textContent = t.speak;
  document.getElementById('continue-label').textContent = t.cont;
  document.getElementById('fact-overlay').hidden = false;
  document.getElementById('btn-continue').focus();
}

function speak() {
  if (!current || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(current.name[lang] + '. ' + current.fact[lang]);
  u.lang = lang === 'id' ? 'id-ID' : 'en-US';
  u.rate = 0.92;
  window.speechSynthesis.speak(u);
}

var audioCtx = null;
function playChime() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99].forEach(function (f, i) {
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime + i * 0.14);
      g.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + i * 0.14 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + i * 0.14 + 0.5);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(audioCtx.currentTime + i * 0.14);
      o.stop(audioCtx.currentTime + i * 0.14 + 0.55);
    });
  } catch (e) {}
}

function confetti() {
  if (reduced) return;
  var cv = document.getElementById('confetti-canvas');
  var ctx = cv.getContext('2d');
  cv.width = window.innerWidth; cv.height = window.innerHeight;
  var colors = ['#38bdf8', '#fcd34d', '#f0abfc', '#4ade80', '#fb923c'];
  var parts = [];
  for (var i = 0; i < 90; i++) {
    parts.push({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.4,
      w: 6 + Math.random() * 7, h: 9 + Math.random() * 8,
      vy: 2 + Math.random() * 3, vx: -1.4 + Math.random() * 2.8,
      rot: Math.random() * Math.PI, vr: -0.08 + Math.random() * 0.16,
      color: colors[i % colors.length] });
  }
  var t0 = null;
  function frame(now) {
    if (!t0) t0 = now;
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (now - t0 < 3400) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  }
  requestAnimationFrame(frame);
}

function applyLang() {
  var t = TEXT[lang];
  document.documentElement.lang = lang;
  document.getElementById('btn-id').classList.toggle('on', lang === 'id');
  document.getElementById('btn-en').classList.toggle('on', lang === 'en');
  document.getElementById('hint-text').textContent = t.hint;
  document.getElementById('zone-sunlight').textContent = t.zoneLabels[0];
  document.getElementById('zone-twilight').textContent = t.zoneLabels[1];
  document.getElementById('zone-midnight').textContent = t.zoneLabels[2];
  buildCreatures();
  renderDepth();
  if (current && !document.getElementById('fact-overlay').hidden) showFact(current);
}
function setLang(next) {
  lang = next;
  try { localStorage.setItem('littlelab.lang', lang); } catch (e) {}
  applyLang();
}

document.getElementById('btn-id').addEventListener('click', function () { setLang('id'); });
document.getElementById('btn-en').addEventListener('click', function () { setLang('en'); });
document.getElementById('btn-speak').addEventListener('click', speak);
document.getElementById('btn-continue').addEventListener('click', function () {
  document.getElementById('fact-overlay').hidden = true;
  if (foundCount >= CREATURES.length) {
    var t = TEXT[lang];
    document.getElementById('finish-title').textContent = t.finishTitle;
    document.getElementById('finish-text').textContent = t.finishText;
    document.getElementById('again-label').textContent = t.again;
    var stars = document.getElementById('finish-stars');
    stars.innerHTML = '';
    CREATURES.forEach(function (c, i) {
      var s = document.createElement('span');
      s.innerHTML = STAR_SVG;
      s.firstChild.style.animationDelay = (i * 0.12) + 's';
      stars.appendChild(s.firstChild);
    });
    document.getElementById('finish-overlay').hidden = false;
    document.getElementById('btn-again').focus();
    confetti();
    playChime();
  }
});
document.getElementById('btn-again').addEventListener('click', function () {
  document.getElementById('finish-overlay').hidden = true;
  found = {}; foundCount = 0; current = null;
  subPos = { x: 50, y: 170, depth: 0 };
  sub.classList.remove('flip');
  placeSub(); renderDepth(); renderProgress(); buildCreatures(); centerOnSub();
});
window.addEventListener('resize', function () { if (!diving) centerOnSub(); });

buildBubbles();
applyLang();
renderProgress();
placeSub();
centerOnSub();
