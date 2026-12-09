"use strict";

/* ---------- diálogos ---------- */
var dialogEl = document.getElementById('dialog');
var dialogText = document.getElementById('dialogText');
var dialogOpen = false;
function showDialog(text) {
  dialogText.innerHTML = '';
  text.split('\n').forEach(function (line, i) {
    if (i) dialogText.appendChild(document.createElement('br'));
    dialogText.appendChild(document.createTextNode(line));
  });
  resetInput(); player.moving = false; player.animT = 0;
  dialogEl.classList.add('show');
  dialogOpen = true;
}
function hideDialog() { dialogEl.classList.remove('show'); dialogOpen = false; }
dialogEl.addEventListener('pointerdown', function (e) { e.preventDefault(); pressA(); });

/* ---------- menú estilo clásico (POKÉMON · BAG · SAVE · OPTION) ---------- */
var menuEl = document.getElementById('menuBox');
var menuItems = menuEl.querySelectorAll('.menu-item');
var menuOpen = false, menuSel = 0;
function paintMenu() {
  menuItems.forEach(function (it, i) { it.classList.toggle('sel', i === menuSel); });
}
function openMenu() {
  if (dialogOpen || game.fading) return;
  resetInput(); player.moving = false; player.animT = 0;
  menuOpen = true; paintMenu();
  menuEl.classList.add('show');
}
function closeMenu() { menuOpen = false; menuEl.classList.remove('show'); }
function toggleMenu() {
  if (game.fading) return;
  if (dialogOpen) return;
  if (menuOpen) closeMenu(); else openMenu();
}
function menuMove(d) {
  var col = menuSel % 2, row = (menuSel - col) / 2;
  if (d === 'left') col = Math.max(0, col - 1);
  if (d === 'right') col = Math.min(1, col + 1);
  if (d === 'up') row = Math.max(0, row - 1);
  if (d === 'down') row = Math.min(1, row + 1);
  menuSel = row * 2 + col;
  paintMenu();
}
function menuConfirm() {
  var i = menuSel;
  closeMenu();
  if (i === 0) showDialog('Todavía no tienes ningún compañero.\n¡Todo se andará!');
  else if (i === 1) showDialog('En la mochila llevas el mapa del pueblo\ny una botella de agua.');
  else if (i === 2) showDialog('Guardar llegará cuando empiece la aventura.\nHoy, solo paseo.');
  else {
    var c = document.getElementById('touchControls');
    var visible = !c.classList.contains('off') && (c.classList.contains('always') || window.matchMedia('(pointer: coarse)').matches);
    c.classList.toggle('off', visible);
    c.classList.toggle('always', !visible);
    showDialog(c.classList.contains('off')
      ? 'Controles en pantalla: desactivados.\nActívalos otra vez desde OPTION.'
      : 'Controles en pantalla: activados.');
  }
}
menuItems.forEach(function (it) {
  it.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    menuSel = parseInt(it.getAttribute('data-i'), 10);
    paintMenu();
    menuConfirm();
  });
});
document.getElementById('menuBtn').addEventListener('click', function () { toggleMenu(); });

function pressA() {
  if (game.fading) return;
  if (menuOpen) { menuConfirm(); return; }
  if (dialogOpen) { hideDialog(); return; }
  /* Tile que tiene delante (desde los pies) */
  var ft = feetTile();
  var tx = ft.x, ty = ft.y;
  if (player.dir === 'up') ty -= 1;
  if (player.dir === 'down') ty += 1;
  if (player.dir === 'left') tx -= 1;
  if (player.dir === 'right') tx += 1;
  var t = game.map.talk[key2(tx, ty)];
  if (t) showDialog(t);
}
function pressB() {
  if (menuOpen) { closeMenu(); return; }
  if (dialogOpen) hideDialog();
}

/* ---------- carteles de lugar ---------- */
var bannerEl = document.getElementById('banner');
var placeEl = document.getElementById('placeName');
var bannerTimer = null;
function showBanner(name) {
  bannerEl.textContent = name;
  placeEl.textContent = name;
  bannerEl.classList.add('show');
  if (bannerTimer) clearTimeout(bannerTimer);
  bannerTimer = setTimeout(function () { bannerEl.classList.remove('show'); }, 2200);
}
