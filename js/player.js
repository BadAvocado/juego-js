"use strict";

/* Atlas PNG: 72 x 112 px. Cada celda mide 24 x 28 px.
   Filas: abajo, arriba, derecha, izquierda.
   Columnas: reposo, paso A, paso B.
   El punto de apoyo se mantiene fijo y la escala es entera. */
var PLAYER_FRAME_W = 24;
var PLAYER_FRAME_H = 28;
var PLAYER_SCALE = 2;
var PLAYER_ROW = { down: 0, up: 1, right: 2, left: 3 };
var PLAYER_WALK_CYCLE = [1, 0, 2, 0];

function drawPlayer(camX, camY) {
  var cx = Math.round(player.x + TILE / 2 - camX);
  var by = Math.round(player.y + TILE - camY);
  if (!playerAtlas.ready) {
    // Reserva visible mientras carga el atlas o si no está disponible.
    rect(cx - 8, by - 40, 16, 16, '#e2483d');
    rect(cx - 7, by - 24, 14, 11, '#f6b26b');
    rect(cx - 8, by - 13, 16, 8, '#d83a2a');
    rect(cx - 7, by - 5, 6, 5, '#394b62');
    rect(cx + 1, by - 5, 6, 5, '#394b62');
    return;
  }
  var row = PLAYER_ROW[player.dir];
  if (row === undefined) row = PLAYER_ROW.down;
  var col = player.moving ? PLAYER_WALK_CYCLE[Math.floor(player.animT) % PLAYER_WALK_CYCLE.length] : 0;
  var w = PLAYER_FRAME_W * PLAYER_SCALE;
  var h = PLAYER_FRAME_H * PLAYER_SCALE;
  ctx.drawImage(playerAtlas,
    col * PLAYER_FRAME_W, row * PLAYER_FRAME_H, PLAYER_FRAME_W, PLAYER_FRAME_H,
    cx - w / 2, by - h, w, h);
}
