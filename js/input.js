"use strict";

/* ---------- entrada ---------- */
var keys = {};
var touchDir = null;
function dirDown(d) {
  if (d === 'up') return keys.up || touchDir === 'up';
  if (d === 'down') return keys.down || touchDir === 'down';
  if (d === 'left') return keys.left || touchDir === 'left';
  if (d === 'right') return keys.right || touchDir === 'right';
  return false;
}
var KEYMAP = {
  ArrowUp:'up', KeyW:'up', ArrowDown:'down', KeyS:'down',
  ArrowLeft:'left', KeyA:'left', ArrowRight:'right', KeyD:'right'
};
document.addEventListener('keydown', function (e) {
  if (KEYMAP[e.code]) {
    if (menuOpen) { menuMove(KEYMAP[e.code]); e.preventDefault(); return; }
    keys[KEYMAP[e.code]] = true; e.preventDefault();
  }
  if (e.repeat && !KEYMAP[e.code]) return;
  if (e.code === 'KeyZ' || e.code === 'Space') { pressA(); e.preventDefault(); }
  if (e.code === 'Enter') { toggleMenu(); e.preventDefault(); }
  if (e.code === 'KeyX' || e.code === 'Escape') { pressB(); }
});
document.addEventListener('keyup', function (e) {
  if (KEYMAP[e.code]) keys[KEYMAP[e.code]] = false;
});

/* Botones táctiles */
document.querySelectorAll('.dbtn[data-dir]').forEach(function (btn) {
  var d = btn.getAttribute('data-dir');
  function on(e) { e.preventDefault(); if(menuOpen){menuMove(d);return;} touchDir = d; btn.classList.add('on'); if(btn.setPointerCapture) btn.setPointerCapture(e.pointerId); }
  function off(e) { if (e) e.preventDefault(); if (touchDir === d) touchDir = null; btn.classList.remove('on'); }
  btn.addEventListener('pointerdown', on);
  btn.addEventListener('pointerup', off);
  btn.addEventListener('pointerleave', off);
  btn.addEventListener('pointercancel', off);
  btn.addEventListener('lostpointercapture', off);
  btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
});
function resetInput() {
  keys = {}; touchDir = null;
  document.querySelectorAll('.dbtn.on').forEach(function (b) { b.classList.remove('on'); });
}
window.addEventListener('blur', resetInput);
document.addEventListener('visibilitychange', function () { if (document.hidden) resetInput(); });
var btnA = document.getElementById('btnA'), btnB = document.getElementById('btnB');
btnA.addEventListener('pointerdown', function (e) { e.preventDefault(); pressA(); });
btnB.addEventListener('pointerdown', function (e) { e.preventDefault(); pressB(); });
