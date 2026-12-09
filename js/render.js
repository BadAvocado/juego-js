"use strict";

/* ---------- render principal ---------- */
function render() {
  var m = game.map;
  /* Si el mapa es más pequeño que la vista (interiores), se centra. */
  var camX = m.w * TILE > VIEW_W
    ? clamp(Math.round(player.x + TILE / 2 - VIEW_W / 2), 0, m.w * TILE - VIEW_W)
    : Math.round((m.w * TILE - VIEW_W) / 2);
  var camY = m.h * TILE > VIEW_H
    ? clamp(Math.round(player.y + 26 - VIEW_H / 2), 0, m.h * TILE - VIEW_H)
    : Math.round((m.h * TILE - VIEW_H) / 2);
  currentCamX=camX;currentCamY=camY;
  ctx.fillStyle = m.outdoor ? '#000' : '#17120d';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  var tx0 = Math.max(0, Math.floor(camX / TILE)), ty0 = Math.max(0, Math.floor(camY / TILE));
  var tx1 = Math.min(m.w - 1, tx0 + Math.ceil(VIEW_W / TILE) + 1), ty1 = Math.min(m.h - 1, ty0 + Math.ceil(VIEW_H / TILE) + 1);

  if (m.outdoor) {
    if (!terrainCanvas) makeTerrain();
    ctx.drawImage(terrainCanvas,-camX,-camY);
    for (var y=ty0;y<=ty1;y++) for(var x=tx0;x<=tx1;x++) if(m.tiles[y][x]==='f')drawFlowers(x*TILE-camX,y*TILE-camY);
    /* objetos ordenados por fila para que el personaje pase por detrás/delante */
    var playerRow = Math.floor((player.y + 26) / TILE);
    for (var ry = 0; ry < m.h; ry++) {
      BUILDINGS.forEach(function (b) { if (b.y + b.h - 1 === ry) drawBuilding(b, camX, camY); });
      if (FOUNTAIN.y + FOUNTAIN.h - 1 === ry) drawFountain(FOUNTAIN.x * TILE - camX, FOUNTAIN.y * TILE - camY, FOUNTAIN.w, FOUNTAIN.h);
      for (var xx = 0; xx < m.w; xx++) if (m.tiles[ry][xx] === 'T') drawTree(xx * TILE - camX, ry * TILE - camY);
      SIGNS.forEach(function (s) { if (s.y === ry) drawSign(s.x * TILE - camX, s.y * TILE - camY); });
      if (playerRow === ry) drawPlayer(camX, camY);
    }
  } else {
    var def = m.def;
    /* pared superior y suelo de madera */
    for (var iy = 0; iy < m.h; iy++) for (var ix = 0; ix < m.w; ix++) {
      var ipx = ix * TILE - camX, ipy = iy * TILE - camY;
      if (m.tiles[iy][ix] === '#') {
        rect(ipx, ipy, TILE, TILE, iy === 0 ? '#8a5a2b' : '#5d3a17');
        if (iy === 0) { rect(ipx, ipy + 24, TILE, 8, '#a9713a'); }
        if (iy === m.h - 1 && ix === m.doorX) { /* hueco de puerta */ }
      } else {
        rect(ipx, ipy, TILE, TILE, def.floor);
        ctx.fillStyle = 'rgba(0,0,0,.08)';
        if ((ix + iy) % 2 === 0) ctx.fillRect(ipx, ipy + 30, TILE, 2);
        ctx.fillRect(ipx, ipy, 2, TILE);
      }
    }
    /* alfombra central y de puerta */
    rect(3 * TILE - camX, 3 * TILE - camY, 5 * TILE, 3 * TILE, def.rug);
    rect(3 * TILE - camX + 4, 3 * TILE - camY + 4, 5 * TILE - 8, 3 * TILE - 8, 'rgba(255,255,255,.18)');
    rect(m.doorX * TILE - camX + 3, (m.h - 1) * TILE - camY + 4, TILE - 6, TILE - 8, '#b03a32');
    rect(m.doorX * TILE - camX, (m.h - 1) * TILE - camY, TILE, 4, '#7c4a1e');
    /* ventanas en la pared superior */
    [2, 8].forEach(function (wx) {
      var wpx = wx * TILE - camX;
      rect(wpx + 4, 6 - camY, 24, 20, '#274b73');
      rect(wpx + 6, 8 - camY, 20, 16, '#8fd4f5');
      rect(wpx + 6, 8 - camY, 8, 7, '#cdf0fd');
    });
    var prow = Math.floor((player.y + 26) / TILE);
    for (var r2 = 0; r2 < m.h; r2++) {
      def.items.forEach(function (it) { if (it.y + (it.h || 1) - 1 === r2) drawItem(it, camX, camY); });
      if (prow === r2) drawPlayer(camX, camY);
    }
  }

  /* fundido de transición */
  if (game.fading > 0) {
    ctx.fillStyle = 'rgba(0,0,0,' + game.fading.toFixed(3) + ')';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}
