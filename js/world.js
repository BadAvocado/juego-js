"use strict";

/* ============================================================
   MAPA EXTERIOR
   Leyenda: T árbol · . hierba · p camino · f flores · s cartel
   ============================================================ */
var EXT_W = 28, EXT_H = 22;
var extRows = ['TTTTTTTTTTTTTTTTTTTTTTTTTTTT', 'T..........................T', 'T..........................T', 'T..........................T', 'TTTTTTTTTT.................T', 'T..........................T', 'T.......................f..T', 'T.......f..................T', 'T..........................T', 'T..................f.......T', 'T..........................T', 'TTTTTT.....................T', 'TTTTTT.....................T', 'TTTTTT..............f......T', 'TTTTTT.....................T', 'T........f.................T', 'T..........................T', 'T..............f...........T', 'T..........................T', 'T.....f....................T', 'T..........................T', 'TTTTTTTTTTTTTTTTTTTTTTTTTTTT'];

/* Edificios del exterior. La puerta es el tile inferior indicado. */
var BUILDINGS = [
  { id:'centro', name:'Centro del pueblo', x:3, y:5, w:4, h:3, doorX:4, vx:112, vy:153, vw:105, vh:98,  roof:'#e8572f', roofLight:'#f47a45', roofDark:'#b83a1e', wall:'#dfe6ee', wallDark:'#b9c4d4', door:'#3a7bd0' },
  { id:'morada', name:'Casa morada',       x:20, y:4, w:5, h:4, doorX:21, vx:640, vy:142, vw:160, vh:108, roof:'#7a4fa3', roofLight:'#9a72c4', roofDark:'#5b3780', wall:'#f0e3c8', wallDark:'#d3bd93', door:'#7a4a21' },
  { id:'azul',   name:'Casa azul',         x:12, y:4, w:6, h:4, doorX:14, vx:404, vy:141, vw:164, vh:110, roof:'#2f7fd0', roofLight:'#5db1ec', roofDark:'#1f5c99', wall:'#f2dd9a', wallDark:'#d9bd6d', door:'#2b5ea6' },
  { id:'casa',   name:'Tu casa',           x:3, y:16, w:5, h:4, doorX:4, vx:96, vy:516, vw:160, vh:108,  roof:'#e07f2e', roofLight:'#f2a558', roofDark:'#b35f1c', wall:'#f5e7c3', wallDark:'#dbc79c', door:'#7a4a21' },
  { id:'verde',  name:'Casa verde',        x:14, y:10, w:4, h:3, doorX:15, vx:453, vy:311, vw:120, vh:106, roof:'#3f9e4d', roofLight:'#63c274', roofDark:'#2c7337', wall:'#f5e7c3', wallDark:'#dbc79c', door:'#7a4a21' }
];
/* Fuente de la plaza (sólida) */
var FOUNTAIN = { x:15, y:14, w:3, h:2 };

function buildExterior() {
  var tiles = [], solid = {}, warps = {}, talk = {};
  for (var y = 0; y < EXT_H; y++) {
    tiles.push([]);
    for (var x = 0; x < EXT_W; x++) {
      var c = extRows[y][x];
      tiles[y].push(c);
      if (c === 'T') solid[key2(x, y)] = true;
    }
  }
  BUILDINGS.forEach(function (b) {
    for (var yy = b.y; yy < b.y + b.h; yy++)
      for (var xx = b.x; xx < b.x + b.w; xx++)
        solid[key2(xx, yy)] = true;
    delete solid[key2(b.doorX, b.y + b.h - 1)];
    warps[key2(b.doorX, b.y + b.h - 1)] = { to: b.id, spawn: 'doorIn' };
  });
  for (var fy = FOUNTAIN.y; fy < FOUNTAIN.y + FOUNTAIN.h; fy++)
    for (var fx = FOUNTAIN.x; fx < FOUNTAIN.x + FOUNTAIN.w; fx++)
      solid[key2(fx, fy)] = true;
  talk[key2(11, 11)] = null; // (la fuente se mira desde el camino)
  return { id:'ext', name:'Pueblo Verde', w: EXT_W, h: EXT_H, tiles: tiles,
           solid: solid, warps: warps, talk: talk, outdoor: true };
}

/* Carteles del exterior (sólidos, se leen con A) */
var SIGNS = [
  { x:9,  y:15,  text:'Pueblo Verde.\nUn sitio tranquilo para pasear.' },
  { x:18, y:15, text:'La fuente de la plaza.\nEl agua está muy fresquita.' }
];

/* ============================================================
   INTERIORES — una habitación por casa
   Muebles: tipo, x, y, ancho, alto, texto al mirar (opcional)
   ============================================================ */
var INTERIOR_DEFS = {
  centro: { name:'Centro del pueblo', floor:'#c8d4e2', rug:'#d8402e', items:[
    { t:'counter', x:3, y:1, w:5, h:1, text:'Mostrador del centro.\nHoy no hay nadie de guardia.' },
    { t:'plant',   x:1, y:1, text:'Una planta muy bien cuidada.' },
    { t:'plant',   x:9, y:1, text:'Una planta muy bien cuidada.' },
    { t:'bench',   x:2, y:4, w:2, h:1, text:'Un banco para sentarse a esperar.' },
    { t:'bench',   x:7, y:4, w:2, h:1, text:'Un banco para sentarse a esperar.' },
    { t:'pc',      x:9, y:4, text:'Un ordenador con el registro del pueblo.' }
  ]},
  morada: { name:'Casa morada', floor:'#d9c49a', rug:'#7a4fa3', items:[
    { t:'shelf', x:1, y:1, w:2, h:1, text:'Estantería llena de novelas de misterio.' },
    { t:'table', x:4, y:3, w:2, h:1, text:'Sobre la mesa hay una partida de cartas a medias.' },
    { t:'chair', x:4, y:4 }, { t:'chair', x:5, y:2 },
    { t:'bed',   x:9, y:1, w:1, h:2, text:'Una cama con una manta morada.' },
    { t:'plant', x:1, y:5, text:'Una fitonia pequeñita, recién regada.' }
  ]},
  azul: { name:'Casa azul', floor:'#d9c49a', rug:'#2f7fd0', items:[
    { t:'tv',    x:4, y:1, w:2, h:1, text:'Están echando las noticias del pueblo.' },
    { t:'sofa',  x:4, y:3, w:2, h:1, text:'Un sofá azul muy cómodo.' },
    { t:'table', x:8, y:4, w:2, h:1, text:'Hay dos tazas de chocolate ya frías.' },
    { t:'bed',   x:1, y:1, w:1, h:2, text:'Una cama bien hecha, con cojines azules.' },
    { t:'plant', x:9, y:5, text:'Una zamioculca enorme junto a la ventana.' }
  ]},
  casa: { name:'Tu casa', floor:'#d9c49a', rug:'#e07f2e', items:[
    { t:'bed',   x:1, y:1, w:1, h:2, text:'Tu cama. Todavía está sin hacer…' },
    { t:'pc',    x:3, y:1, text:'Tu ordenador. Hay un proyecto de Java abierto.' },
    { t:'shelf', x:8, y:1, w:2, h:1, text:'Consolas antiguas, muy bien ordenadas.' },
    { t:'tv',    x:8, y:4, w:2, h:1, text:'Una tele de tubo conectada a la consola.' },
    { t:'plant', x:5, y:5, text:'Tu mimosa se ha cerrado un poquito al pasar.' },
    { t:'table', x:4, y:3, w:2, h:1, text:'Sobre la mesa, apuntes de clase.' }
  ]},
  verde: { name:'Casa verde', floor:'#d9c49a', rug:'#3f9e4d', items:[
    { t:'stove', x:1, y:1, text:'Huele a sopa recién hecha.' },
    { t:'sink',  x:2, y:1, text:'El grifo gotea un poquito.' },
    { t:'table', x:4, y:3, w:3, h:1, text:'Una mesa grande, lista para merendar.' },
    { t:'chair', x:4, y:4 }, { t:'chair', x:6, y:4 },
    { t:'bed',   x:9, y:1, w:1, h:2, text:'Una cama con una manta verde de cuadros.' },
    { t:'plant', x:9, y:5, text:'Un adenium con el tronco bien gordito.' }
  ]}
};
var INT_W = 11, INT_H = 8;

function buildInterior(id) {
  var def = INTERIOR_DEFS[id];
  var tiles = [], solid = {}, warps = {}, talk = {};
  for (var y = 0; y < INT_H; y++) {
    tiles.push([]);
    for (var x = 0; x < INT_W; x++) {
      var wall = (x === 0 || y === 0 || x === INT_W - 1 || y === INT_H - 1);
      tiles[y].push(wall ? '#' : '.');
      if (wall) solid[key2(x, y)] = true;
    }
  }
  var doorX = 5, doorY = INT_H - 1;
  delete solid[key2(doorX, doorY)];
  warps[key2(doorX, doorY)] = { to: 'ext', spawn: 'doorOut', from: id };
  def.items.forEach(function (it) {
    var w = it.w || 1, h = it.h || 1;
    for (var yy = it.y; yy < it.y + h; yy++)
      for (var xx = it.x; xx < it.x + w; xx++) {
        solid[key2(xx, yy)] = true;
        if (it.text) talk[key2(xx, yy)] = it.text;
      }
  });
  return { id: id, name: def.name, w: INT_W, h: INT_H, tiles: tiles, solid: solid,
           warps: warps, talk: talk, outdoor: false, def: def, doorX: doorX };
}

/* ---------- estado del juego ---------- */
var maps = { ext: buildExterior() };
Object.keys(INTERIOR_DEFS).forEach(function (id) { maps[id] = buildInterior(id); });
SIGNS.forEach(function (s) {
  maps.ext.solid[key2(s.x, s.y)] = true;
  maps.ext.talk[key2(s.x, s.y)] = s.text;
});
maps.ext.talk[key2(FOUNTAIN.x + 1, FOUNTAIN.y)] = 'La fuente de la plaza.\nEl agua está muy fresquita.';
maps.ext.talk[key2(FOUNTAIN.x, FOUNTAIN.y)] = maps.ext.talk[key2(FOUNTAIN.x + 1, FOUNTAIN.y)];
maps.ext.talk[key2(FOUNTAIN.x + 2, FOUNTAIN.y)] = maps.ext.talk[key2(FOUNTAIN.x + 1, FOUNTAIN.y)];
maps.ext.talk[key2(FOUNTAIN.x + 1, FOUNTAIN.y + 1)] = maps.ext.talk[key2(FOUNTAIN.x + 1, FOUNTAIN.y)];

var game = {
  map: maps.ext,
  fading: 0,          // 0 = sin transición, 1 = fundido activo
  fadeDir: 0,
  pendingWarp: null
};

var player = {
  x: 336, y: 271,    // posición en píxeles (esquina sup. izq.)
  w: 14, h: 12,                  // caja de colisión (pies)
  dir: 'down',
  moving: false,
  animT: 0
};
var SPEED = 1.65;                 // píxeles por frame a 60 fps
