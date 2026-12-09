"use strict";

/* ---------- bucle ---------- */
var last = 0;
function loop(ts) {
  var dt = Math.min(0.05, (ts - last) / 1000 || 0.016);
  last = ts;
  update(dt);
  render();
  requestAnimationFrame(loop);
}
showBanner('Pueblo Verde');
requestAnimationFrame(loop);

/* ---------- ayuda y controles en pantalla para PC ---------- */
document.getElementById('helpBtn').addEventListener('click', function () {
  document.getElementById('helpPanel').classList.toggle('open');
});
if (window.matchMedia('(pointer: fine)').matches) {
  /* En PC los botones también pueden venir bien: se muestran si se toca la pantalla */
  document.getElementById('stage').addEventListener('pointerdown', function () {
    document.getElementById('touchControls').classList.add('always');
  }, { once: true });
}
