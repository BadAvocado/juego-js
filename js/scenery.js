"use strict";

/* ============================================================
   DIBUJO
   ============================================================ */
function drawGrass(x,y,px,py) {
 rect(px,py,TILE,TILE,'#2ddd52');
 for(var i=0;i<2;i++) {var r=hash(x*17+i,y*23+i); if(r<.25)continue;
 var a=px+3+Math.floor(r*21), b=py+4+Math.floor(hash(y+i,x+9)*20);
 rect(a,b,2,3,'#25cb4b');rect(a+3,b+2,2,3,'#25cb4b');rect(a+5,b-1,2,3,'#25cb4b');}
}
var terrainCanvas=null;
function makeTerrain(){
 var prev=ctx; terrainCanvas=document.createElement('canvas');terrainCanvas.width=EXT_W*TILE;terrainCanvas.height=EXT_H*TILE;
 ctx=terrainCanvas.getContext('2d');ctx.imageSmoothingEnabled=false;
 for(var y=0;y<EXT_H;y++)for(var x=0;x<EXT_W;x++)drawGrass(x,y,x*TILE,y*TILE);
 // Union of the paths, with no tile seams. Slightly irregular grass edges.
 var paths=[[32,263,EXT_W*TILE-64,50],[344,186,55,97],[659,237,42,76],[141,470,42,46],[492,460,45,14]];
 paths.forEach(function(p){rect(p[0]-3,p[1]-3,p[2]+6,p[3]+6,'#82e36b');});
 paths.forEach(function(p){rect(p[0],p[1],p[2],p[3],'#e6d65f');
 for(var i=0;i<p[2];i+=5){var n=Math.floor(hash(i,p[0])*4);rect(p[0]+i,p[1]-n,5,n,'#e6d65f');rect(p[0]+i,p[1]+p[3],5,n,'#e6d65f');}
 for(var j=0;j<p[3];j+=5){var n=Math.floor(hash(j,p[1])*4);rect(p[0]-n,p[1]+j,n,5,'#e6d65f');rect(p[0]+p[2],p[1]+j,n,5,'#e6d65f');}
 for(var k=0;k<p[2]*p[3]/350;k++){var x=p[0]+3+Math.floor(hash(k,p[0])*Math.max(1,p[2]-6)),y=p[1]+3+Math.floor(hash(k,p[1])*Math.max(1,p[3]-6));rect(x,y,1,2,'#dccc58');}
 });
 // Cover the intersection to ensure its internal boundaries disappear.
 rect(344,259,55,10,'#e6d65f');
 ctx=prev;
}
function drawFlowers(px,py){if(art.flower.ready)ctx.drawImage(art.flower,px+2,py+5,28,23);}
function drawTree(px,py){if(art.tree.ready)ctx.drawImage(art.tree,px-7,py-16,47,50);}
var currentCamX=0,currentCamY=0;
function drawSign(px, py) {
  rect(px + 14, py + 14, 4, 14, '#7a4a21');
  rect(px + 4, py + 2, 24, 14, '#a9713a');
  rect(px + 4, py + 2, 24, 3, '#c98d4e');
  rect(px + 6, py + 7, 20, 2, '#7a4a21');
  rect(px + 6, py + 11, 14, 2, '#7a4a21');
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.strokeRect(px + 4.5, py + 2.5, 23, 13);
}
function drawFountain(px, py, wTiles, hTiles) {
  var w = wTiles * TILE, h = hTiles * TILE;
  rect(px, py, w, h, '#9aa7bd');                       // borde de piedra
  rect(px + 3, py + 3, w - 6, h - 6, '#c3cedd');
  rect(px + 8, py + 8, w - 16, h - 16, '#3f9fd8');     // agua
  rect(px + 8, py + 8, w - 16, 5, '#6fc3ee');
  ctx.fillStyle = '#bfe6fa';
  ctx.fillRect(px + 16, py + 20, 14, 3); ctx.fillRect(px + 56, py + 34, 16, 3); ctx.fillRect(px + 30, py + 44, 12, 3);
  var cx = px + w / 2, cy = py + h / 2;                 // surtidor central
  rect(cx - 6, cy - 8, 12, 16, '#8b98ad');
  rect(cx - 2, cy - 16, 4, 9, '#8b98ad');
  ctx.fillStyle = '#dff4ff';
  ctx.fillRect(cx - 8, cy - 20, 3, 6); ctx.fillRect(cx + 5, cy - 20, 3, 6); ctx.fillRect(cx - 1, cy - 23, 3, 7);
}

function drawBuilding(b, camX, camY) {
  var px = b.x * TILE - camX, py = b.y * TILE - camY;
  var w = b.w * TILE, h = b.h * TILE;
  if (art[b.id] && art[b.id].ready) { ctx.drawImage(art[b.id],b.vx-camX,b.vy-camY,b.vw,b.vh); return; }
  var wallTop = py + 62, OL = '#26313d';
  /* sombra de la casa sobre la hierba */
  ctx.fillStyle = 'rgba(16,58,20,.30)';
  ctx.fillRect(px + 4, py + h - 2, w + 12, 8);
  ctx.fillRect(px + 8, py + h + 6, w + 4, 4);
  /* lateral derecho: la cara que da el volumen casi 3D de la foto */
  ctx.fillStyle = b.roofDark;
  ctx.beginPath();
  ctx.moveTo(px + w, py + 14); ctx.lineTo(px + w + 12, py + 6);
  ctx.lineTo(px + w + 12, wallTop); ctx.lineTo(px + w, wallTop);
  ctx.closePath(); ctx.fill();
  rect(px + w, wallTop, 12, py + h - wallTop, b.wallDark);
  rect(px + w + 10, py + 6, 2, h - 6, OL);
  ctx.fillStyle = 'rgba(255,255,255,.10)';
  ctx.fillRect(px + w + 3, py + 16, 3, wallTop - py - 26);
  /* muro frontal */
  rect(px, wallTop, w, py + h - wallTop, b.wall);
  rect(px, wallTop, w, 4, 'rgba(0,0,0,.16)');
  rect(px, py + h - 7, w, 7, b.wallDark);
  rect(px, wallTop, 3, py + h - wallTop, OL);
  rect(px, py + h - 3, w, 3, OL);

  if (b.id === 'centro') {
    /* tejado ABOVEDADO como el de la foto: arco de medio punto
       con franjas verticales naranjas */
    var ccx = px + w / 2;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(px - 3, wallTop);
    ctx.lineTo(px - 3, wallTop - 26);
    ctx.ellipse(ccx, wallTop - 26, w / 2 + 3, 34, 0, Math.PI, 0);
    ctx.lineTo(px + w + 3, wallTop);
    ctx.closePath();
    ctx.clip();
    rect(px - 3, py, w + 6, wallTop - py, '#d8402e');
    ctx.fillStyle = b.roof;
    for (var ax = px - 3; ax < px + w + 3; ax += 15) ctx.fillRect(ax, py, 8, wallTop - py);
    ctx.fillStyle = 'rgba(255,255,255,.14)';
    ctx.fillRect(px + 8, py, 26, wallTop - py);
    ctx.fillStyle = 'rgba(0,0,0,.13)';
    ctx.fillRect(px + w - 34, py, 30, wallTop - py);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(px - 3, wallTop);
    ctx.lineTo(px - 3, wallTop - 26);
    ctx.ellipse(ccx, wallTop - 26, w / 2 + 3, 34, 0, Math.PI, 0);
    ctx.lineTo(px + w + 3, wallTop);
    ctx.closePath();
    ctx.strokeStyle = OL; ctx.lineWidth = 2; ctx.stroke();
    rect(px - 3, wallTop - 5, w + 6, 5, b.roofDark);
    /* emblema redondo del centro */
    var ex = ccx, ey = wallTop - 22;
    ctx.fillStyle = OL;
    ctx.beginPath(); ctx.arc(ex, ey, 12, 0, 7); ctx.fill();
    ctx.fillStyle = '#f6f3e7';
    ctx.beginPath(); ctx.arc(ex, ey, 10.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#d8402e';
    ctx.beginPath(); ctx.arc(ex, ey, 6, 0, 7); ctx.fill();
    ctx.fillStyle = '#f6f3e7';
    ctx.fillRect(ex - 1.5, ey - 6, 3, 12);
    ctx.fillRect(ex - 6, ey - 1.5, 12, 3);
  } else {
    /* tejado con superficie superior vista desde arriba,
       como el azul y el verde de la foto */
    rect(px + 6, py + 4, w - 12, 28, b.roofLight);
    ctx.fillStyle = 'rgba(0,0,0,.13)';
    for (var hy = py + 11; hy < py + 30; hy += 7) ctx.fillRect(px + 6, hy, w - 12, 2);
    rect(px + 6, py + 4, w - 12, 4, 'rgba(255,255,255,.30)');
    ctx.strokeStyle = OL; ctx.lineWidth = 2;
    ctx.strokeRect(px + 6, py + 4, w - 12, 28);
    /* cara frontal del tejado */
    rect(px - 3, py + 32, w + 6, 24, b.roof);
    ctx.fillStyle = 'rgba(255,255,255,.09)';
    for (var sx = px + 6; sx < px + w - 4; sx += 15) ctx.fillRect(sx, py + 35, 5, 18);
    ctx.fillStyle = 'rgba(0,0,0,.10)';
    ctx.fillRect(px - 3, py + 44, w + 6, 3);
    /* alero oscuro */
    rect(px - 3, py + 56, w + 6, 6, b.roofDark);
    rect(px - 3, py + 60, w + 6, 2, OL);
    rect(px - 3, py + 32, 3, 30, OL);
  }

  /* ventanas grandes azules con marco oscuro y brillo */
  for (var vx = b.x + 1; vx < b.x + b.w - 1; vx++) {
    if (vx === b.doorX) continue;
    if ((vx - b.x) % 2 === 0) continue;
    var wx = vx * TILE - camX + 4, wy = wallTop + 15;
    rect(wx, wy, 24, 26, OL);
    rect(wx + 2, wy + 2, 20, 22, '#3f9fd8');
    rect(wx + 2, wy + 2, 9, 9, '#a5dcf7');
    rect(wx + 11, wy + 2, 2, 22, OL);
    rect(wx + 2, wy + 12, 20, 2, OL);
  }
  /* puerta ancha con marco y escalón */
  var dx = b.doorX * TILE - camX + 3, dy = py + h - 44;
  rect(dx, dy, 26, 44, '#5d3a17');
  rect(dx + 3, dy + 3, 20, 41, b.door);
  if (b.id === 'centro') rect(dx + 12, dy + 3, 2, 41, 'rgba(0,0,0,.35)');
  rect(dx + 17, dy + 23, 3, 3, '#f2d06b');
  rect(dx - 3, py + h - 3, 32, 3, '#8b98ad');
}

/* ---------- muebles de interior ---------- */
function drawItem(it, camX, camY) {
  var px = it.x * TILE - camX, py = it.y * TILE - camY;
  var w = (it.w || 1) * TILE, h = (it.h || 1) * TILE;
  switch (it.t) {
    case 'bed':
      rect(px + 2, py, w - 4, h, '#8a5a2b'); rect(px + 4, py + 4, w - 8, h - 8, '#e8eef7');
      rect(px + 4, py + 4, w - 8, 14, '#f8f6ee'); rect(px + 6, py + 6, w - 12, 8, '#bcd2ea');
      rect(px + 4, py + 22, w - 8, h - 26, '#57b6e8'); break;
    case 'table':
      rect(px + 2, py + 6, w - 4, h - 10, '#a9713a'); rect(px + 2, py + 6, w - 4, 5, '#c98d4e');
      rect(px + 8, py + h - 4, 5, 4, '#7a4a21'); rect(px + w - 13, py + h - 4, 5, 4, '#7a4a21'); break;
    case 'chair':
      rect(px + 7, py + 4, 18, 10, '#8a5a2b'); rect(px + 7, py + 12, 18, 14, '#a9713a'); break;
    case 'sofa':
      rect(px + 2, py + 4, w - 4, h - 6, '#2b5ea6'); rect(px + 2, py + 2, w - 4, 10, '#3a7bd0');
      rect(px + 4, py + 14, w - 8, 4, '#3a7bd0'); break;
    case 'shelf':
      rect(px + 2, py + 2, w - 4, h - 4, '#8a5a2b');
      ctx.fillStyle = '#e2483d'; ctx.fillRect(px + 7, py + 7, 5, 9); ctx.fillRect(px + 26, py + 7, 5, 9);
      ctx.fillStyle = '#3f7fbf'; ctx.fillRect(px + 14, py + 7, 5, 9); ctx.fillRect(px + 40, py + 7, 5, 9);
      ctx.fillStyle = '#57b24a'; ctx.fillRect(px + 21, py + 7, 4, 9); ctx.fillRect(px + 50, py + 7, 5, 9);
      rect(px + 4, py + 18, w - 8, 3, '#5d3a17'); break;
    case 'tv':
      rect(px + 6, py + 3, w - 12, h - 8, '#3a4152'); rect(px + 10, py + 6, w - 20, h - 15, '#9fd8ef');
      rect(px + 10, py + 6, 10, 7, '#d8f3fd'); rect(px + w / 2 - 8, py + h - 5, 16, 3, '#23283b'); break;
    case 'pc':
      rect(px + 5, py + 6, 22, 17, '#2b3049'); rect(px + 8, py + 9, 16, 11, '#7fd0a8');
      rect(px + 6, py + 25, 20, 4, '#57607a'); break;
    case 'plant':
      rect(px + 11, py + 18, 10, 10, '#b05a2e'); rect(px + 11, py + 18, 10, 3, '#8f4520');
      ctx.fillStyle = '#2c9e33';
      ctx.fillRect(px + 7, py + 6, 18, 12); ctx.fillRect(px + 11, py + 2, 10, 16);
      ctx.fillStyle = '#46c24e'; ctx.fillRect(px + 10, py + 5, 7, 6); break;
    case 'counter':
      rect(px, py + 8, w, h - 8, '#e8b13c'); rect(px, py + 8, w, 6, '#f6cd6b');
      rect(px, py + h - 4, w, 4, '#b57f22');
      ctx.fillStyle = '#f6f3e7'; ctx.fillRect(px + w / 2 - 9, py + 12, 18, 12);
      ctx.fillStyle = '#d8402e'; ctx.fillRect(px + w / 2 - 2, py + 14, 4, 8); ctx.fillRect(px + w / 2 - 5, py + 17, 10, 3); break;
    case 'bench':
      rect(px + 2, py + 10, w - 4, 9, '#a9713a'); rect(px + 2, py + 4, w - 4, 5, '#c98d4e');
      rect(px + 6, py + 19, 4, 6, '#7a4a21'); rect(px + w - 10, py + 19, 4, 6, '#7a4a21'); break;
    case 'stove':
      rect(px + 3, py + 4, 26, 26, '#dfe6ee'); rect(px + 6, py + 7, 9, 9, '#3a4152'); rect(px + 17, py + 7, 9, 9, '#3a4152');
      rect(px + 6, py + 19, 20, 9, '#9aa7bd'); break;
    case 'sink':
      rect(px + 3, py + 6, 26, 20, '#c3cedd'); rect(px + 7, py + 10, 18, 10, '#8fa2bd');
      rect(px + 14, py + 3, 4, 6, '#57607a'); break;
  }
}
