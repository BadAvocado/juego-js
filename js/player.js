"use strict";

/* ---------- personaje: animación de cuatro fases ----------
   Los PNG originales comparten una caja de 40x44. Generamos
   dos fotogramas de paso por dirección, manteniendo inmóvil
   la cabeza y el torso. El lado izquierdo refleja el derecho.
   Cada fotograma se guarda en memoria una sola vez. */
function makeWalkFrames(img, side) {
  if (img.walkFrames) return img.walkFrames;
  var frames = [img];
  for (var phase = 0; phase < 2; phase++) {
    var frame = document.createElement('canvas');
    frame.width = 40; frame.height = 44;
    var c = frame.getContext('2d');
    c.imageSmoothingEnabled = false;
    // La cabeza, los brazos y el torso no saltan.
    c.drawImage(img, 0, 0, 40, 36, 0, 0, 40, 36);
    // Las piernas alternan apoyo y avance.
    // El pie adelantado lateralmente conserva la línea de apoyo.
    var leftX = side ? (phase === 0 ? -3 : 3) : 0;
    var rightX = side ? (phase === 0 ? 3 : -3) : 0;
    var leftY = phase === 0 ? -2 : 0;
    var rightY = phase === 1 ? -2 : 0;
    c.drawImage(img, 0, 36, 20, 8, leftX, 36 + leftY, 20, 8);
    c.drawImage(img, 20, 36, 20, 8, 20 + rightX, 36 + rightY, 20, 8);
    frames.push(frame);
  }
  img.walkFrames = frames;
  return frames;
}

function drawPlayer(camX, camY) {
  var cx = Math.round(player.x + TILE / 2 - camX);
  var by = Math.round(player.y + TILE - camY);
  var side = player.dir === 'left' || player.dir === 'right';
  var img = player.dir === 'up' ? spriteBack : player.dir === 'down' ? spriteFront : spriteSide;
  if (!img.ready) { img = spriteFront; side = false; }
  if (!img.ready) {
    // Reserva visible si fallan los recursos gráficos.
    rect(cx - 8, by - 40, 16, 16, '#e2483d');
    rect(cx - 7, by - 24, 14, 11, '#f6b26b');
    rect(cx - 8, by - 13, 16, 8, '#d83a2a');
    rect(cx - 7, by - 5, 6, 5, '#394b62');
    rect(cx + 1, by - 5, 6, 5, '#394b62');
    return;
  }
  var cycle = [1, 0, 2, 0];
  var frame = player.moving ? cycle[Math.floor(player.animT) % 4] : 0;
  var frames = makeWalkFrames(img, side);
  ctx.save();
  ctx.translate(cx, by);
  if (player.dir === 'left' && side) ctx.scale(-1, 1);
  ctx.drawImage(frames[frame], -25, -55, 50, 55);
  ctx.restore();
}
