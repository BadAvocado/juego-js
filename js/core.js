"use strict";

/* Pueblo Verde: constantes del motor, recursos y utilidades. */

var TILE = 32;                 // tamaño de un tile en el canvas
var VIEW_W = 480, VIEW_H = 320; // vista más cerrada: todo se ve más grande, como en la foto
var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

/* Recursos gráficos PNG relativos a index.html. */
function loadSprite(src) {
  var im = new Image();
  im.ready = false;
  im.onload = function () { im.ready = true; };
  im.onerror = function () { im.ready = false; console.error('No se pudo cargar el gráfico: ' + src); };
  im.src = src;
  return im;
}
// Atlas de 3 columnas y 4 filas: reposo y dos pasos por dirección.
var playerAtlas = loadSprite('assets/player-walk.png');

var art = {};
art['centro'] = loadSprite('assets/centro.png');
art['azul']   = loadSprite('assets/casa-azul.png');
art['verde']  = loadSprite('assets/casa-verde.png');
art['flower'] = loadSprite('assets/flower.png');
art['tree']   = loadSprite('assets/tree.png');
art['front']  = loadSprite('assets/portrait.png');
art['morada'] = loadSprite('assets/casa-morada.png');
art['casa']   = loadSprite('assets/tu-casa.png');

/* ---------- utilidades ---------- */
function hash(x, y) {          // pseudo-aleatorio estable por tile
  var n = (x * 374761393 + y * 668265263) ^ 0x5bf03635;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function key2(x, y) { return x + ',' + y; }
function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w, h); }
