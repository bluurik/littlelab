/* Little Lab · Waktu Bermain: otomatis 20 menit main, lalu istirahat 2 jam.
   Sengaja tanpa tombol mati di menu (anak tidak boleh menemukan cara mematikannya).
   Buka kunci hanya dari layar istirahat: tahan tombol 3 detik + jawab soal hitung. */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
  'use strict';
  var KEY = 'littlelab.timer';
  var PLAY_MS = 20 * 60 * 1000;
  var REST_MS = 2 * 60 * 60 * 1000;
  var WARN_MS = 60 * 1000;

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  function save(s) { try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {} }
  function lang() { try { return localStorage.getItem('littlelab.lang') === 'id' ? 'id' : 'en'; } catch (e) { return 'en'; } }
  var T = {
    id: { warn: 'Sebentar lagi selesai ya, satu mainan lagi.', rest: 'Waktunya istirahat', sub: 'Sampai jumpa lagi nanti!', parent: 'Orang tua', hold: 'Tahan 3 detik untuk membuka', q: 'Berapa', add: '+5 menit', off: 'Matikan timer', unlock: 'Buka', wrong: 'Coba lagi ya', left: 'sisa' },
    en: { warn: 'Almost done, one more toy.', rest: 'Time to rest', sub: 'See you again later!', parent: 'Parent', hold: 'Hold 3 seconds to unlock', q: 'What is', add: '+5 minutes', off: 'Turn timer off', unlock: 'Unlock', wrong: 'Try again', left: 'left' }
  };

  var PARENT_PAGE = /^\/(panduan|ketentuan|privasi|donasi)(\/|\.html)?$/.test(location.pathname);
  var state = load();
  var warned = false;
  var overlay = null, chip = null, tickId = null;

  function fmt(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function ensureChip() {
    if (PARENT_PAGE) return { textContent: '' };
    if (chip) return chip;
    chip = document.createElement('div');
    chip.setAttribute('aria-hidden', 'true');
    var hud = document.querySelector('.hud');
    if (hud) {
      /* Homepage: timer jadi bagian HUD, tidak melayang menimpa kartu saat scroll. */
      chip.className = 'll-timer-chip';
      var right = hud.querySelector('.hud-right');
      if (right) hud.insertBefore(chip, right); else hud.appendChild(chip);
    } else {
      chip.style.cssText = 'position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:900;padding:4px 9px;border-radius:999px;background:rgba(20,27,61,.55);color:rgba(255,255,255,.92);font:700 11px system-ui,sans-serif;pointer-events:none;backdrop-filter:blur(4px)';
      document.body.appendChild(chip);
    }
    return chip;
  }

  function showWarn() {
    if (PARENT_PAGE) return;
    var t = T[lang()];
    var el = document.createElement('div');
    el.textContent = t.warn;
    el.style.cssText = 'position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:901;max-width:88vw;padding:12px 20px;border-radius:999px;background:#ffc94f;color:#3a2a00;font:800 16px system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25)';
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 8000);
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        var ctx = new AC();
        [880, 1174.66].forEach(function (freq, i) {
          var o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = freq;
          g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.35);
          g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.35 + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.35 + 0.32);
          o.connect(g); g.connect(ctx.destination);
          o.start(ctx.currentTime + i * 0.35); o.stop(ctx.currentTime + i * 0.35 + 0.36);
        });
      }
    } catch (e) {}
    try { if (navigator.vibrate) navigator.vibrate([120, 80, 120]); } catch (e) {}
  }

  function mascotSVG() {
    return '<svg viewBox="0 0 100 100" width="120" height="120" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M42 12h16M46 12v22L28 78a8 8 0 0 0 7 12h30a8 8 0 0 0 7-12L54 34V12"/>' +
      '<path d="M36 62h28l6 16a8 8 0 0 1-7 12H37a8 8 0 0 1-7-12Z" fill="#2fbf71" stroke="none" opacity=".85"/>' +
      '<path d="M40 74q4 3 8 0M52 74q4 3 8 0"/><path d="M46 83q4 3 8 0"/></svg>';
  }

  function showRest() {
    if (PARENT_PAGE || overlay) return;
    var t = T[lang()];
    overlay = document.createElement('div');
    overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-modal','true'); overlay.setAttribute('aria-label', t.rest);
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:linear-gradient(180deg,#0b1026,#05081a);color:#eaf1ff;font-family:system-ui,sans-serif;text-align:center';
    var stars = '';
    for (var i = 0; i < 42; i++) {
      var sx = Math.random() * 100, sy = Math.random() * 100, ss = 2 + Math.random() * 3, sd = (Math.random() * 3).toFixed(2);
      stars += '<span style="position:absolute;left:' + sx + '%;top:' + sy + '%;width:' + ss + 'px;height:' + ss + 'px;border-radius:50%;background:#ffe9a8;animation:llTwinkle 2.6s ease-in-out ' + sd + 's infinite alternate"></span>';
    }
    overlay.innerHTML =
      '<style>@keyframes llTwinkle{from{opacity:.15;transform:scale(.7)}to{opacity:1;transform:scale(1.25)}}' +
      '@keyframes llBreathe{from{transform:translateY(0) scale(1)}to{transform:translateY(-7px) scale(1.03)}}' +
      '@keyframes llZ{0%{opacity:0;transform:translate(0,6px) scale(.7)}35%{opacity:1}100%{opacity:0;transform:translate(16px,-30px) scale(1.25)}}' +
      '@keyframes llMoonGlow{from{filter:drop-shadow(0 0 6px rgba(255,233,168,.35))}to{filter:drop-shadow(0 0 18px rgba(255,233,168,.75))}}</style>' +
      stars +
      '<svg viewBox="0 0 24 24" width="54" height="54" fill="#ffe9a8" aria-hidden="true" style="position:absolute;top:34px;right:38px;animation:llMoonGlow 3.2s ease-in-out infinite alternate"><path d="M20.6 14.5A8.7 8.7 0 0 1 9.5 3.4a8.7 8.7 0 1 0 11.1 11.1Z"/></svg>' +
      '<div style="position:relative">' +
      '<div style="position:relative;display:inline-block;animation:llBreathe 3.4s ease-in-out infinite alternate">' + mascotSVG() +
      '<span style="position:absolute;top:-4px;right:-16px;font-weight:900;font-size:20px;color:#cdd8ff;animation:llZ 3s ease-in-out infinite">Z</span>' +
      '<span style="position:absolute;top:-4px;right:-16px;font-weight:900;font-size:15px;color:#cdd8ff;animation:llZ 3s ease-in-out 1s infinite">z</span>' +
      '<span style="position:absolute;top:-4px;right:-16px;font-weight:900;font-size:11px;color:#cdd8ff;animation:llZ 3s ease-in-out 2s infinite">z</span></div>' +
      '<h1 style="margin:14px 0 6px;font-size:30px">' + t.rest + '</h1>' +
      '<p style="margin:0 0 8px;opacity:.8;font-size:17px">' + t.sub + '</p>' +
      '<p id="llRestLeft" style="margin:0 0 28px;opacity:.55;font-weight:700"></p>' +
      '<button id="llParentBtn" type="button" style="min-height:48px;padding:12px 24px;border-radius:999px;border:1px solid rgba(234,241,255,.35);background:transparent;color:#eaf1ff;font:700 15px system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none">' + t.parent + '</button>' +
      '<p style="margin:10px 0 0;opacity:.55;font-size:13px;font-weight:600">' + t.hold + '</p>' +
      '<div id="llGate" hidden style="margin-top:20px"></div></div>';
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    try { speechSynthesis.cancel(); } catch (e) {}

    var btn = overlay.querySelector('#llParentBtn');
    var holdTimer = null;
    function startHold(e) {
      e.preventDefault();
      btn.textContent = t.hold;
      holdTimer = setTimeout(showGate, 3000);
    }
    function cancelHold() { clearTimeout(holdTimer); btn.textContent = t.parent; }
    btn.addEventListener('pointerdown', startHold);
    btn.addEventListener('pointerup', cancelHold);
    btn.addEventListener('pointerleave', cancelHold);
    btn.addEventListener('pointercancel', cancelHold);
    btn.setAttribute('aria-label', t.parent + '. ' + t.hold);
    var keyHeld = false;
    btn.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !keyHeld) { keyHeld = true; startHold(e); }
    });
    btn.addEventListener('keyup', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { keyHeld = false; cancelHold(); }
    });
    btn.addEventListener('blur', function () { keyHeld = false; cancelHold(); });
    btn.focus();
  }

  function showGate() {
    var t = T[lang()];
    var gate = overlay.querySelector('#llGate');
    var a = 6 + Math.floor(Math.random() * 7), b = 5 + Math.floor(Math.random() * 8);
    gate.hidden = false;
    gate.innerHTML =
      '<p style="font-weight:800;font-size:18px;margin:0 0 10px">' + t.q + ' ' + a + ' + ' + b + '?</p>' +
      '<input id="llAnswer" inputmode="numeric" autocomplete="off" aria-label="' + t.q + ' ' + a + ' + ' + b + '?" style="width:110px;min-height:48px;border-radius:14px;border:1px solid rgba(234,241,255,.35);background:rgba(255,255,255,.08);color:#fff;font:800 20px system-ui,sans-serif;text-align:center">' +
      '<div style="margin-top:14px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
      '<button id="llUnlock" type="button" style="min-height:48px;padding:12px 22px;border-radius:999px;border:0;background:#ffc94f;color:#3a2a00;font:800 15px system-ui,sans-serif">' + t.unlock + '</button>' +
      '<button id="llAdd" type="button" style="min-height:48px;padding:12px 22px;border-radius:999px;border:1px solid rgba(234,241,255,.35);background:transparent;color:#eaf1ff;font:700 15px system-ui,sans-serif">' + t.add + '</button>' +
      '<button id="llOff" type="button" style="min-height:48px;padding:12px 22px;border-radius:999px;border:1px solid rgba(234,241,255,.35);background:transparent;color:#eaf1ff;font:700 15px system-ui,sans-serif">' + t.off + '</button></div>' +
      '<p id="llWrong" aria-live="polite" style="color:#ffb3b3;font-weight:700;min-height:20px"></p>';
    var input = gate.querySelector('#llAnswer');
    input.focus();
    function check() {
      if (parseInt(input.value, 10) === a + b) return true;
      gate.querySelector('#llWrong').textContent = t.wrong;
      input.value = ''; input.focus();
      return false;
    }
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); gate.querySelector('#llUnlock').click(); }
    });
    gate.querySelector('#llUnlock').addEventListener('click', function () {
      if (!check()) return;
      save({ endsAt: Date.now() + PLAY_MS, restUntil: 0 }); location.reload();
    });
    gate.querySelector('#llAdd').addEventListener('click', function () {
      if (!check()) return;
      save({ endsAt: Date.now() + 5 * 60 * 1000, restUntil: 0 });
      location.reload();
    });
    gate.querySelector('#llOff').addEventListener('click', function () {
      if (!check()) return;
      save({ disabled: true }); location.reload();
    });
  }

  function tick() {
    state = load();
    if (state && state.disabled) { if (chip) chip.remove(), chip = null; return; }
    if (!state) {
      state = { endsAt: Date.now() + PLAY_MS, restUntil: 0 };
      save(state);
    }
    var now = Date.now();
    if (state.restUntil && now < state.restUntil) {
      showRest();
      var el = overlay && overlay.querySelector('#llRestLeft');
      if (el) el.textContent = fmt(state.restUntil - now);
      return;
    }
    if (state.restUntil && now >= state.restUntil) { save({ endsAt: now + PLAY_MS, restUntil: 0 }); location.reload(); return; }
    if (state.endsAt && now >= state.endsAt) {
      save({ endsAt: 0, restUntil: now + REST_MS });
      showRest();
      return;
    }
    if (state.endsAt) {
      var left = state.endsAt - now;
      ensureChip().textContent = fmt(left);
      if (left <= WARN_MS && !warned) { warned = true; showWarn(); }
    }
  }


  /* Anak menekan lama teks: cegah seleksi, menu salin, dan lompat ke pencarian. */
  try {
    var st = document.createElement('style');
    st.textContent = 'html,body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
      'img{-webkit-user-drag:none;user-drag:none}' +
      'input,textarea{-webkit-user-select:text;user-select:text}';
    (document.head || document.documentElement).appendChild(st);
    document.addEventListener('contextmenu', function (e) {
      if (!e.target.closest || !e.target.closest('input,textarea')) e.preventDefault();
    });
    document.addEventListener('selectstart', function (e) {
      if (!e.target.closest || !e.target.closest('input,textarea')) e.preventDefault();
    });
    document.addEventListener('dragstart', function (e) { e.preventDefault(); });
  } catch (e) { /* abaikan */ }

  window.LittleLabTimer = {
    start: function () {
      save({ endsAt: Date.now() + PLAY_MS, restUntil: 0 });
      warned = false; tick();
    },
    stop: function () { save({ disabled: true }); if (chip) chip.remove(), chip = null; },
    active: function () { var s = load(); return !(s && s.disabled); }
  };

  tick();
  tickId = setInterval(tick, 1000);
})();
