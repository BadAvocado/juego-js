"use strict";

/* ---------- colisiones y movimiento ---------- */
function tileSolid(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= game.map.w || ty >= game.map.h) return true;
  return !!game.map.solid[key2(tx, ty)];
}
function boxHitsSolid(nx, ny) {
  /* caja de los pies: parte baja de la celda del personaje */
  var x0 = nx + (TILE - player.w) / 2, x1 = x0 + player.w - 1;
  var y0 = ny + 20, y1 = ny + TILE - 1;
  var tx0 = Math.floor(x0 / TILE), tx1 = Math.floor(x1 / TILE);
  var ty0 = Math.floor(y0 / TILE), ty1 = Math.floor(y1 / TILE);
  for (var ty = ty0; ty <= ty1; ty++)
    for (var tx = tx0; tx <= tx1; tx++)
      if (tileSolid(tx, ty)) return true;
  return false;
}
function feetTile() {
  return {
    x: Math.floor((player.x + TILE / 2) / TILE),
    y: Math.floor((player.y + 26) / TILE)
  };
}

function startWarp(w) {
  player.moving = false; player.animT = 0;
  game.fading = 0.001; game.fadeDir = 1; game.pendingWarp = w;
}
function doWarp(w) {
  player.moving = false; player.animT = 0;
  hideDialog();
  if (w.to === 'ext') {
    var b = null;
    BUILDINGS.forEach(function (bb) { if (bb.id === w.from) b = bb; });
    game.map = maps.ext;
    player.x = b.doorX * TILE;
    player.y = (b.y + b.h) * TILE;      // justo debajo de la puerta
    player.dir = 'down';
  } else {
    game.map = maps[w.to];
    player.x = game.map.doorX * TILE;
    player.y = (INT_H - 2) * TILE;      // dentro, sobre la alfombra
    player.dir = 'up';
  }
  showBanner(game.map.name);
}

function update(dt) {
  if (game.fading) {
    game.fading += game.fadeDir * dt * 3.2;
    if (game.fading >= 1 && game.pendingWarp) {
      doWarp(game.pendingWarp);
      game.pendingWarp = null;
      game.fadeDir = -1;
    }
    if (game.fading <= 0) { game.fading = 0; game.fadeDir = 0; }
    game.fading = clamp(game.fading, 0, 1);
    return;
  }
  if (dialogOpen || menuOpen) { player.moving = false; player.animT = 0; return; }

  var dx = 0, dy = 0;
  if (dirDown('up')) dy = -1;
  else if (dirDown('down')) dy = 1;
  else if (dirDown('left')) dx = -1;
  else if (dirDown('right')) dx = 1;

  player.moving = !!(dx || dy);
  if (player.moving) {
    player.dir = dx < 0 ? 'left' : dx > 0 ? 'right' : dy < 0 ? 'up' : 'down';
    var step = SPEED * (dt * 60);
    var oldX = player.x, oldY = player.y;
    var nx = player.x + dx * step, ny = player.y + dy * step;
    if (!boxHitsSolid(nx, player.y)) player.x = nx;
    if (!boxHitsSolid(player.x, ny)) player.y = ny;
    var walked = Math.hypot(player.x - oldX, player.y - oldY);
    player.moving = walked > 0.001;
    if (player.moving) player.animT = (player.animT + walked / 9) % 4;
    else player.animT = 0;
  } else {
    player.animT = 0;
  }
  player.x = clamp(player.x, 0, game.map.w * TILE - TILE);
  player.y = clamp(player.y, 0, game.map.h * TILE - TILE);

  var ft = feetTile();
  var w = game.map.warps[key2(ft.x, ft.y)];
  if (w) startWarp(w);
}
