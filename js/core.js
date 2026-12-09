"use strict";

/* ============================================================
   PUEBLO VERDE — pueblo pixel estilo clásico
   Solo pasear y entrar en las casas.
   El pueblo se dibuja con canvas, tile a tile.
   El personaje son tres PNG en assets/ (player.png,
   player-side.png y player-back.png), todos en la misma
   caja de 40x44. Están trazados sobre el sprite de la
   propia imagen de Layla: misma gorra en cúpula, mismo
   rectángulo blanco, orejas, ojos de barra, camiseta y
   pantalón. drawPlayer() elige qué PNG mostrar según la
   dirección y lo dibuja a escala uniforme de 50x55.
   El arte de edificios, árboles y flores también está
   en assets/ como archivos PNG separados.
   ============================================================ */

var TILE = 32;                 // tamaño de un tile en el canvas
var VIEW_W = 480, VIEW_H = 320; // vista más cerrada: todo se ve más grande, como en la foto
var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

/* Los sprites del personaje: tres PNG con la misma paleta y
   proporciones, trazados sobre el sprite de la imagen de Layla.
   Frontal, lado (mirando a la derecha) y espaldas.
   Van en assets/ como archivos PNG separados: así se
   pueden descargar, ver y editar uno a uno. */
var spriteReady = false;   // true cuando el frontal ha cargado
function loadSprite(src, isFront) {
  var im = new Image();
  im.ready = false;
  im.onload = function () { im.ready = true; if (isFront) spriteReady = true; };
  im.onerror = function () { im.ready = false; console.error('No se pudo cargar el gráfico: ' + src); };
  im.src = src;
  return im;
}
/* Los sprites del personaje y el arte del pueblo son archivos PNG
   en assets/ (no van incrustados en base64 en este HTML).
   El personaje es el sprite de Layla, hecho por ella. */
var spriteFront = loadSprite('assets/player.png', true);
var spriteSide  = loadSprite('assets/player-side.png', false);
var spriteBack  = loadSprite('assets/player-back.png', false);

var art = {};
art['centro'] = loadSprite('assets/centro.png', false);
art['azul']   = loadSprite('assets/casa-azul.png', false);
art['verde']  = loadSprite('assets/casa-verde.png', false);
art['flower'] = loadSprite('assets/flower.png', false);
art['tree']   = loadSprite('assets/tree.png', false);
art['front']  = loadSprite('assets/portrait.png', false);
art['morada'] = loadSprite('assets/casa-morada.png', false);
art['casa']   = loadSprite('assets/tu-casa.png', false);

/* ---------- utilidades ---------- */
function hash(x, y) {          // pseudo-aleatorio estable por tile
  var n = (x * 374761393 + y * 668265263) ^ 0x5bf03635;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function key2(x, y) { return x + ',' + y; }
function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w, h); }
