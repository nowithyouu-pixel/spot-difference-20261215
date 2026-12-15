// The five paintings. Each painter draws one panel (584 x 496).
// `mut` is the set of difference ids active in the twin panel;
// the original panel is painted with an empty set.
import {
  seededRandom, skyGradient, rect, roundRect, circle, ellipse, poly,
  strokeLine, cloud, bird, star, litWindow, lampPost, pineTree,
  crate, barrel, flower, textLabel, grain,
} from './paint-kit.js';

function paintHarbor(ctx, mut, seed) {
  const rand = seededRandom(seed);
  skyGradient(ctx, [[0, '#7ec8e3'], [0.45, '#f9c784'], [0.72, '#fc8a6b'], [1, '#f27059']]);
  circle(ctx, 430, 118, 44, '#fff3b0');
  circle(ctx, 430, 118, 34, '#ffd60a');
  cloud(ctx, 120, 62, 1.1, 'rgba(255,244,230,0.92)');
  cloud(ctx, 300, 44, 0.8, 'rgba(255,244,230,0.85)');
  cloud(ctx, 530, 170, 0.9, 'rgba(255,214,190,0.8)');
  bird(ctx, 210, 84, 1, '#40324a'); bird(ctx, 252, 106, 0.8, '#40324a');
  bird(ctx, 74, 130, 0.9, '#40324a'); bird(ctx, 540, 66, 0.85, '#40324a');
  if (!mut.has('bird-gone')) bird(ctx, 468, 74, 1.25, '#2b2135');
  // distant headland + harbour houses
  poly(ctx, [[0, 330], [150, 288], [300, 322], [584, 300], [584, 350], [0, 350]], '#6d597a');
  const houseCols = ['#e5989b', '#ffb4a2', '#ffcdb2', '#b5838d'];
  for (let i = 0; i < 4; i++) {
    const hx = 408 + i * 44, hy = 238 + (i % 2) * 14;
    rect(ctx, hx, hy, 40, 92, houseCols[i]);
    poly(ctx, [[hx - 4, hy], [hx + 44, hy], [hx + 20, hy - 24]], '#5a3d5a');
    litWindow(ctx, hx + 6, hy + 16, 11, 15, i === 1);
    litWindow(ctx, hx + 23, hy + 16, 11, 15, false);
    litWindow(ctx, hx + 14, hy + 48, 12, 16, i === 3);
  }
  litWindow(ctx, 492, 254, 20, 26, mut.has('window-lit'));
  // lighthouse
  poly(ctx, [[108, 360], [172, 360], [160, 170], [120, 170]], '#f1fa8c');
  poly(ctx, [[114, 300], [166, 300], [163, 252], [117, 252]], '#e63946');
  poly(ctx, [[119, 212], [161, 212], [160, 180], [120, 180]], '#e63946');
  rect(ctx, 116, 146, 48, 28, '#2b2135');
  rect(ctx, 126, 150, 28, 20, '#ffe29a');
  poly(ctx, [[110, 146], [170, 146], [140, 122]], '#2b2135');
  strokeLine(ctx, 140, 122, 140, 100, '#2b2135', 3);
  poly(ctx, [[140, 100], [172, 108], [140, 118]], mut.has('flag-colour') ? '#118ab2' : '#ef476f');
  litWindow(ctx, 132, 322, 16, 22, true);
  // sea
  rect(ctx, 0, 348, 584, 148, '#1d7a8c');
  for (let i = 0; i < 46; i++) {
    const y = 356 + rand() * 128, x = rand() * 560;
    strokeLine(ctx, x, y, x + 14 + rand() * 26, y, rand() > 0.6 ? '#ffd60a' : '#a8dadc', 2.5);
  }
  ellipse(ctx, 430, 380, 60, 7, 'rgba(255,214,10,0.5)');
  ellipse(ctx, 430, 404, 42, 6, 'rgba(255,214,10,0.4)');
  // small boat
  poly(ctx, [[196, 386], [268, 386], [252, 406], [210, 406]], '#9d4edd');
  strokeLine(ctx, 232, 386, 232, 322, '#5a3d2b', 4);
  poly(ctx, [[232, 326], [232, 380], [262, 380]], '#ffffff');
  poly(ctx, [[232, 336], [232, 380], [208, 380]], '#ffd166');
  // big boat, its sail is a difference
  poly(ctx, [[308, 398], [432, 398], [408, 424], [330, 424]], '#7f5539');
  rect(ctx, 308, 390, 124, 10, '#5a3d2b');
  strokeLine(ctx, 352, 392, 352, 248, '#4a2f22', 5);
  poly(ctx, [[356, 254], [356, 386], [424, 386]], mut.has('sail-colour') ? '#06d6a0' : '#ef476f');
  poly(ctx, [[348, 268], [348, 386], [300, 386]], '#fff8e7');
  circle(ctx, 386, 406, 7, '#ffd166'); circle(ctx, 356, 406, 7, '#ffd166');
  if (mut.has('buoy-extra')) {
    poly(ctx, [[146, 442], [174, 442], [166, 412], [154, 412]], '#e63946');
    rect(ctx, 151, 424, 18, 7, '#ffffff');
    ellipse(ctx, 160, 446, 22, 5, 'rgba(255,255,255,0.55)');
  }
  // pier foreground
  rect(ctx, 0, 446, 584, 50, '#8a5a3b');
  for (let x = 0; x < 584; x += 42) strokeLine(ctx, x, 446, x, 496, '#6f4529', 3);
  rect(ctx, 0, 446, 584, 6, '#a9714b');
  lampPost(ctx, 96, 452, 52, mut.has('lamp-lit'));
  lampPost(ctx, 560, 452, 52, true);
  crate(ctx, 30, 452, 40); barrel(ctx, 452, 450, 42);
  if (!mut.has('crate-gone')) crate(ctx, 488, 412, 48, '#c98a54');
  barrel(ctx, 262, 452, 40, '#6a994e');
  for (let i = 0; i < 7; i++) flower(ctx, 150 + i * 18, 472, i % 2 ? '#ef476f' : '#ffd166', '#fff3b0', 0.8);
  grain(ctx, rand, 260);
}

function paintMarket(ctx, mut, seed) {
  const rand = seededRandom(seed);
  skyGradient(ctx, [[0, '#8ecae6'], [0.55, '#caf0f8'], [1, '#fef9c3']]);
  circle(ctx, 66, 58, 30, '#ffd60a'); circle(ctx, 66, 58, 40, 'rgba(255,214,10,0.3)');
  cloud(ctx, 470, 52, 1, 'rgba(255,255,255,0.95)');
  cloud(ctx, 180, 40, 0.75, 'rgba(255,255,255,0.9)');
  // back buildings
  const cols = ['#f4a261', '#e9c46a', '#e76f51', '#f1fa8c', '#ffb4a2'];
  for (let i = 0; i < 5; i++) {
    const bx = i * 118 - 6, bh = 150 + (i % 3) * 26;
    rect(ctx, bx, 300 - bh, 112, bh, cols[i]);
    poly(ctx, [[bx - 4, 300 - bh], [bx + 116, 300 - bh], [bx + 56, 262 - bh]], '#9d4edd');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
      litWindow(ctx, bx + 14 + c * 36, 316 - bh + r * 44, 18, 24, rand() > 0.72);
  }
  if (mut.has('bird-extra')) {
    ellipse(ctx, 74, 98, 13, 9, '#6c757d'); circle(ctx, 86, 90, 6, '#495057');
    poly(ctx, [[92, 90], [100, 93], [92, 96]], '#ffb703');
    strokeLine(ctx, 70, 106, 70, 114, '#e76f51', 2); strokeLine(ctx, 78, 106, 78, 114, '#e76f51', 2);
  }
  // clock tower
  rect(ctx, 262, 96, 60, 214, '#e9c46a');
  poly(ctx, [[254, 98], [330, 98], [292, 44]], '#2a9d8f');
  circle(ctx, 292, 92, 30, '#fff8e7'); circle(ctx, 292, 92, 30, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#2b2135'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(292, 92, 29, 0, Math.PI * 2); ctx.stroke();
  const hourA = mut.has('clock-hands') ? -0.4 : -2.2;
  const minA = mut.has('clock-hands') ? 2.6 : 0.5;
  strokeLine(ctx, 292, 92, 292 + Math.cos(hourA) * 15, 92 + Math.sin(hourA) * 15, '#2b2135', 5);
  strokeLine(ctx, 292, 92, 292 + Math.cos(minA) * 22, 92 + Math.sin(minA) * 22, '#2b2135', 3.5);
  circle(ctx, 292, 92, 4, '#e63946');
  litWindow(ctx, 282, 150, 20, 30, true);
  // bunting
  const flagCols = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b'];
  for (const [x1, y1, x2, y2] of [[0, 128, 262, 168], [322, 168, 584, 122]]) {
    ctx.strokeStyle = '#5a3d5a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2); ctx.stroke();
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      const fx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const fy = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 34) + t * t * y2;
      let col = flagCols[i % flagCols.length];
      if (mut.has('bunting-flag') && Math.abs(fx - 398) < 14) col = '#9d4edd';
      poly(ctx, [[fx - 11, fy], [fx + 11, fy], [fx, fy + 24]], col);
    }
  }
  // ground
  rect(ctx, 0, 430, 584, 66, '#d9ae7e');
  for (let i = 0; i < 26; i++) ellipse(ctx, rand() * 584, 438 + rand() * 52, 16, 4, '#c69a68');
  // stalls
  const stall = (x, awningA, awningB, goods) => {
    rect(ctx, x, 330, 168, 104, '#8a5a3b');
    rect(ctx, x - 6, 322, 180, 14, '#a9714b');
    strokeLine(ctx, x + 6, 330, x + 6, 236, '#5a3d2b', 6);
    strokeLine(ctx, x + 162, 330, x + 162, 236, '#5a3d2b', 6);
    for (let i = 0; i < 6; i++)
      poly(ctx, [[x - 12 + i * 32, 274], [x + 20 + i * 32, 274], [x + 16 + i * 32, 232], [x - 16 + i * 32, 232]],
        i % 2 ? awningA : awningB);
    ctx.globalAlpha = 0.25;
    for (const py of [362, 394, 422]) rect(ctx, x + 4, py, 160, 4, '#5a3d2b');
    ctx.globalAlpha = 1;
    goods(x);
  };
  stall(28, mut.has('awning-colour') ? '#118ab2' : '#e63946', '#fff8e7', (x) => {
    for (let i = 0; i < 8; i++) circle(ctx, x + 26 + i * 17, 352, 11, i % 2 ? '#fb8500' : '#ffb703');
    for (let i = 0; i < 7; i++) circle(ctx, x + 34 + i * 17, 332, 10, '#e63946');
    crate(ctx, x + 8, 388, 42); barrel(ctx, x + 118, 390, 42, '#2a9d8f');
  });
  stall(212, '#2a9d8f', '#fff8e7', (x) => {
    for (let i = 0; i < 6; i++) circle(ctx, x + 20 + i * 22, 344, 9, '#9d4edd');
    const melons = mut.has('melon-count') ? 4 : 5;
    for (let i = 0; i < melons; i++) ellipse(ctx, 224 + i * 34, 402, 19, 15, '#40916c');
    for (let i = 0; i < 3; i++) ellipse(ctx, 258 + i * 34, 374, 18, 14, '#52b788');
    const jarXs = mut.has('jar-extra') ? [308, 330, 352, 374] : [330, 352, 374];
    for (const jx of jarXs) {
      roundRect(ctx, jx - 8, 404, 16, 24, 4, '#ffb703');
      rect(ctx, jx - 6, 400, 12, 6, '#9d0208');
    }
  });
  stall(396, '#f4a261', '#fff8e7', (x) => {
    for (let i = 0; i < 5; i++) ellipse(ctx, x + 24 + i * 28, 350, 15, 10, '#e9c46a');
    for (let i = 0; i < 4; i++) roundRect(ctx, x + 18 + i * 36, 384, 28, 34, 8, '#bc6c25');
  });
  roundRect(ctx, 438, 238, 108, 46, 8, mut.has('sign-letter') ? '#118ab2' : '#9d0208');
  textLabel(ctx, 'BAKERY', 492, 262, 25, '#fff8e7');
  // shoppers
  const person = (x, y, coat, hat) => {
    circle(ctx, x, y - 52, 11, '#f2c29b');
    poly(ctx, [[x - 14, y], [x + 14, y], [x + 9, y - 42], [x - 9, y - 42]], coat);
    ellipse(ctx, x, y - 62, 15, 5, hat); rect(ctx, x - 8, y - 74, 16, 12, hat);
  };
  person(196, 478, '#118ab2', '#ffd166');
  person(392, 484, '#ef476f', '#06d6a0');
  person(556, 476, '#6a4c93', '#ffb703');
  if (!mut.has('cat-gone')) {
    ellipse(ctx, 468, 458, 22, 12, '#343a40');
    circle(ctx, 488, 448, 10, '#343a40');
    poly(ctx, [[481, 442], [484, 430], [489, 441]], '#343a40');
    poly(ctx, [[490, 441], [496, 431], [498, 443]], '#343a40');
    ctx.strokeStyle = '#343a40'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(448, 456); ctx.quadraticCurveTo(430, 440, 438, 424); ctx.stroke();
    circle(ctx, 485, 447, 2, '#ffd166'); circle(ctx, 492, 447, 2, '#ffd166');
  }
  grain(ctx, rand, 220);
}

function paintGreenhouse(ctx, mut, seed) {
  const rand = seededRandom(seed);
  skyGradient(ctx, [[0, '#a7c4bc'], [0.6, '#d8e8d0'], [1, '#eef3d8']]);
  // rain outside the glass
  ctx.strokeStyle = 'rgba(70,110,140,0.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x = rand() * 584, y = rand() * 496;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 20); ctx.stroke();
  }
  // glasshouse frame
  ctx.strokeStyle = '#386150'; ctx.lineWidth = 5;
  for (let x = 24; x <= 560; x += 67) { ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, 496); ctx.stroke(); }
  for (let y = 30; y <= 496; y += 78) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(584, y); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(292, 210, 270, Math.PI, 0); ctx.stroke();
  ctx.globalAlpha = 0.16; rect(ctx, 0, 0, 584, 496, '#ffffff'); ctx.globalAlpha = 1;
  if (mut.has('pane-crack')) {
    ctx.strokeStyle = '#e8f4f8'; ctx.lineWidth = 2.5;
    const cx = 500, cy = 120;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      strokeLine(ctx, cx, cy, cx + Math.cos(a) * (18 + (i % 3) * 9), cy + Math.sin(a) * (18 + (i % 3) * 9), '#e8f4f8', 2.5);
    }
    circle(ctx, cx, cy, 4, '#ffffff');
  }
  // hanging lamp
  strokeLine(ctx, 292, 0, 292, 84, '#2f2a3a', 3);
  poly(ctx, [[266, 116], [318, 116], [304, 84], [280, 84]], '#1d7874');
  circle(ctx, 292, 118, 11, mut.has('lamp-off') ? '#8d99ae' : '#ffe29a');
  if (!mut.has('lamp-off')) { ctx.globalAlpha = 0.35; circle(ctx, 292, 118, 34, '#ffd166'); ctx.globalAlpha = 1; }
  lampPost(ctx, 56, 470, 120, true, '#386150');
  lampPost(ctx, 536, 470, 120, false, '#386150');
  // shelf with jars
  rect(ctx, 330, 222, 210, 10, '#7c552f');
  const jarCols = ['#90e0a8', '#f9c784', '#a2d2ff', '#ffc8dd', '#caffbf'];
  for (let i = 0; i < 5; i++) {
    const jx = 344 + i * 40;
    const col = i === 1 && mut.has('jar-colour') ? '#e07a1f' : jarCols[i];
    roundRect(ctx, jx, 182, 28, 40, 6, col);
    rect(ctx, jx + 3, 176, 22, 8, '#5a3d2b');
    circle(ctx, jx + 14, 204, 7, 'rgba(255,255,255,0.55)');
  }
  // monstera, one leaf fewer in the twin
  const leaves = mut.has('leaf-count') ? 5 : 6;
  for (let i = 0; i < leaves; i++) {
    const a = -2.5 + i * 0.52;
    const lx = 240 + Math.cos(a) * 62, ly = 300 + Math.sin(a) * 58;
    strokeLine(ctx, 240, 372, lx, ly, '#2d6a4f', 4);
    ellipse(ctx, lx, ly, 30, 17, i % 2 ? '#40916c' : '#2d6a4f', a);
  }
  poly(ctx, [[208, 372], [272, 372], [260, 434], [220, 434]], '#bc6c25');
  rect(ctx, 204, 362, 72, 14, '#9c6644');
  // tall flower
  strokeLine(ctx, 452, 440, 452, 368, '#2d6a4f', 5);
  ellipse(ctx, 432, 410, 18, 8, '#40916c', -0.5);
  ellipse(ctx, 472, 396, 18, 8, '#40916c', 0.5);
  flower(ctx, 452, 356, mut.has('flower-colour') ? '#4361ee' : '#ef476f', '#ffd166', 2.6);
  flower(ctx, 410, 392, '#f78c6b', '#fff3b0', 1.5);
  flower(ctx, 496, 402, '#ffd166', '#e63946', 1.5);
  poly(ctx, [[420, 440], [484, 440], [472, 486], [432, 486]], '#386150');
  // left planting bench
  rect(ctx, 24, 330, 170, 12, '#7c552f');
  for (let i = 0; i < 4; i++) {
    const px = 38 + i * 42;
    poly(ctx, [[px, 298], [px + 32, 298], [px + 27, 330], [px + 5, 330]], '#bc6c25');
    for (let j = 0; j < 5; j++) ellipse(ctx, px + 16 + Math.cos(j * 1.26) * 13, 284 + Math.sin(j * 1.26) * 10, 12, 7, '#52b788', j);
    flower(ctx, px + 16, 272, ['#ef476f', '#ffd166', '#c77dff', '#ff8fa3'][i], '#fff3b0', 1.1);
  }
  if (!mut.has('butterfly-gone')) {
    ellipse(ctx, 136, 142, 15, 9, '#c77dff', -0.6);
    ellipse(ctx, 164, 142, 15, 9, '#ff8fa3', 0.6);
    ellipse(ctx, 140, 160, 11, 7, '#9d4edd', 0.5);
    ellipse(ctx, 160, 160, 11, 7, '#ef476f', -0.5);
    ellipse(ctx, 150, 152, 4, 13, '#2b2135');
  }
  // path and pots
  poly(ctx, [[190, 496], [394, 496], [340, 434], [244, 434]], '#d9c7a7');
  for (let i = 0; i < 5; i++) ellipse(ctx, 262 + (i % 2) * 56, 452 + i * 10, 24, 6, '#c3ab84');
  const canX = mut.has('can-moved') ? 132 : 96;
  roundRect(ctx, canX - 26, 430, 52, 34, 8, '#118ab2');
  poly(ctx, [[canX + 24, 436], [canX + 52, 420], [canX + 56, 430], [canX + 26, 448]], '#0b6e8f');
  ctx.strokeStyle = '#0b6e8f'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(canX - 4, 430, 17, Math.PI, 0); ctx.stroke();
  if (mut.has('pot-extra')) {
    poly(ctx, [[492, 428], [540, 428], [532, 470], [500, 470]], '#bc6c25');
    rect(ctx, 488, 418, 56, 12, '#9c6644');
    flower(ctx, 516, 404, '#ffd166', '#e63946', 1.4);
  }
  if (mut.has('snail-extra')) {
    ellipse(ctx, 330, 466, 22, 8, '#a7c957');
    circle(ctx, 322, 458, 12, '#e07a1f'); circle(ctx, 322, 458, 7, '#f4a261');
    strokeLine(ctx, 348, 460, 354, 446, '#a7c957', 3);
    strokeLine(ctx, 352, 462, 360, 450, '#a7c957', 3);
    circle(ctx, 354, 445, 3, '#2b2135'); circle(ctx, 361, 449, 3, '#2b2135');
  }
  for (let i = 0; i < 9; i++) flower(ctx, 30 + i * 66, 482, i % 2 ? '#ff8fa3' : '#c77dff', '#fff3b0', 0.9);
  grain(ctx, rand, 180);
}

function paintObservatory(ctx, mut, seed) {
  const rand = seededRandom(seed);
  skyGradient(ctx, [[0, '#141b3d'], [0.55, '#3b2d5c'], [0.82, '#8e4a6b'], [1, '#e07a5f']]);
  for (let i = 0; i < 130; i++) {
    const x = rand() * 584, y = rand() * 320, r = rand() * 1.8 + 0.6;
    circle(ctx, x, y, r, rand() > 0.85 ? '#ffd166' : '#eef2ff');
  }
  if (!mut.has('star-gone')) star(ctx, 96, 70, 13, '#fff3b0');
  star(ctx, 210, 46, 8, '#eef2ff'); star(ctx, 356, 66, 7, '#ffd166');
  // moon: crescent in the original, fuller in the twin
  circle(ctx, 492, 84, 34, '#f4f1de');
  if (!mut.has('moon-phase')) circle(ctx, 510, 74, 30, '#2b2757');
  circle(ctx, 480, 96, 6, '#ddd8c4'); circle(ctx, 500, 66, 4, '#ddd8c4');
  if (mut.has('comet-extra')) {
    star(ctx, 436, 122, 11, '#caf0f8');
    for (let i = 0; i < 4; i++)
      strokeLine(ctx, 430 - i * 4, 128 + i * 5, 392 - i * 10, 156 + i * 6, 'rgba(168,218,220,0.75)', 3 - i * 0.5);
  }
  // hills
  poly(ctx, [[0, 396], [140, 330], [300, 380], [470, 326], [584, 372], [584, 496], [0, 496]], '#22304a');
  poly(ctx, [[0, 440], [200, 396], [420, 432], [584, 408], [584, 496], [0, 496]], '#182238');
  // observatory dome
  rect(ctx, 186, 316, 196, 118, '#e8e3d9');
  rect(ctx, 186, 316, 196, 14, '#b8b2a7');
  ctx.fillStyle = '#8ecae6';
  ctx.beginPath(); ctx.arc(284, 318, 104, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#5b8fb9'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(284, 318, 104 - i * 20, Math.PI, 0); ctx.stroke();
  }
  rect(ctx, 300, 216, 34, 104, '#2b2135');
  const tilt = mut.has('telescope-angle') ? -0.95 : -0.62;
  ctx.save(); ctx.translate(322, 292); ctx.rotate(tilt);
  roundRect(ctx, 0, -13, 104, 26, 12, '#e63946');
  rect(ctx, 88, -16, 20, 32, '#ffd166');
  rect(ctx, -18, -8, 20, 16, '#2b2135');
  ctx.restore();
  litWindow(ctx, 238, 196, 24, 28, mut.has('dome-window'));
  litWindow(ctx, 214, 352, 22, 30, true);
  litWindow(ctx, 322, 352, 22, 30, false);
  roundRect(ctx, 266, 372, 36, 62, 14, '#5a3d5a');
  circle(ctx, 294, 404, 3.5, '#ffd166');
  // cabin
  rect(ctx, 52, 368, 132, 82, '#7f5539');
  poly(ctx, [[42, 370], [194, 370], [118, 322]], '#4a2f3f');
  rect(ctx, 150, 330, 16, 34, '#9c6644');
  cloud(ctx, 162, 312, 0.55, 'rgba(238,242,255,0.75)');
  litWindow(ctx, 72, 392, 26, 32, true);
  litWindow(ctx, 118, 392, 26, 32, mut.has('cabin-window'));
  // owl on a branch
  strokeLine(ctx, 0, 322, 104, 306, '#3d2b2b', 8);
  if (mut.has('owl-extra')) {
    ellipse(ctx, 66, 290, 15, 19, '#9c6644');
    circle(ctx, 60, 282, 7, '#f4f1de'); circle(ctx, 72, 282, 7, '#f4f1de');
    circle(ctx, 60, 282, 3, '#2b2135'); circle(ctx, 72, 282, 3, '#2b2135');
    poly(ctx, [[63, 288], [69, 288], [66, 293]], '#ffb703');
  }
  // dish
  strokeLine(ctx, 452, 392, 452, 338, '#8d99ae', 6);
  ctx.fillStyle = '#e8e3d9';
  ctx.beginPath(); ctx.ellipse(452, 326, 42, 20, -0.5, 0, Math.PI * 2); ctx.fill();
  strokeLine(ctx, 452, 326, 474, 306, '#8d99ae', 3);
  circle(ctx, 476, 304, 6, mut.has('dish-colour') ? '#06d6a0' : '#e63946');
  // pines and fence
  pineTree(ctx, 420, 448, 1.05); pineTree(ctx, 486, 462, 0.85);
  if (!mut.has('pine-gone')) pineTree(ctx, 532, 446, 1.15);
  pineTree(ctx, 30, 466, 0.9);
  for (let x = 120; x < 470; x += 34) rect(ctx, x, 446, 6, 34, '#5a3d2b');
  rect(ctx, 116, 456, 360, 6, '#7c552f');
  lampPost(ctx, 210, 478, 34, mut.has('fence-lamp'));
  lampPost(ctx, 398, 478, 34, true);
  for (let i = 0; i < 24; i++) circle(ctx, rand() * 584, 452 + rand() * 40, 1.8, '#ffd166');
  grain(ctx, rand, 160);
}

function paintTrain(ctx, mut, seed) {
  const rand = seededRandom(seed);
  skyGradient(ctx, [[0, '#0d1b3e'], [0.6, '#274060'], [1, '#4a5d8f']]);
  for (let i = 0; i < 110; i++) circle(ctx, rand() * 584, rand() * 240, rand() * 1.6 + 0.6, '#eef2ff');
  if (!mut.has('star-gone')) star(ctx, 452, 62, 11, '#fff3b0');
  circle(ctx, 76, 64, 27, '#f4f1de'); circle(ctx, 90, 56, 23, '#1a2a52');
  poly(ctx, [[0, 250], [120, 140], [240, 250]], '#2c3e63');
  poly(ctx, [[170, 250], [330, 120], [490, 250]], '#22335a');
  poly(ctx, [[380, 250], [500, 156], [584, 250]], '#2c3e63');
  poly(ctx, [[306, 148], [330, 120], [356, 148], [342, 140], [330, 152], [318, 140]], '#eef2ff');
  pineTree(ctx, 40, 268, 0.8, '#12283a', '#1b3a4b');
  pineTree(ctx, 548, 272, 0.75, '#12283a', '#1b3a4b');
  // steam rings behind the signs, one fewer in the twin
  const rings = mut.has('steam-count') ? 3 : 4;
  for (let i = 0; i < rings; i++)
    cloud(ctx, 72 + i * 26, 224 - i * 20, 0.6 + i * 0.15, 'rgba(238,242,255,0.88)');
  // station canopy, clock and signs
  rect(ctx, 0, 196, 584, 14, '#5a3d5a');
  for (let x = 16; x < 584; x += 72) strokeLine(ctx, x, 210, x, 250, '#3d2b3f', 5);
  roundRect(ctx, 44, 140, 152, 54, 8, mut.has('sign-colour') ? '#e63946' : '#118ab2');
  textLabel(ctx, 'TWINLIGHT', 120, 160, 24, '#fff8e7');
  textLabel(ctx, 'STATION', 120, 182, 17, '#ffd166');
  circle(ctx, 292, 96, 34, '#fff8e7');
  ctx.strokeStyle = '#2b2135'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(292, 96, 33, 0, Math.PI * 2); ctx.stroke();
  strokeLine(ctx, 292, 96, 292, 74, '#2b2135', 3);
  const minA = mut.has('station-clock') ? 1.9 : -0.5;
  strokeLine(ctx, 292, 96, 292 + Math.cos(minA) * 24, 96 + Math.sin(minA) * 24, '#e63946', 4);
  strokeLine(ctx, 292, 62, 292, 128, '#2b2135', 4);
  roundRect(ctx, 468, 122, 64, 56, 6, mut.has('poster-colour') ? '#06d6a0' : '#ef476f');
  circle(ctx, 500, 144, 13, '#ffd60a');
  poly(ctx, [[478, 172], [522, 172], [500, 150]], '#2b2135');
  lampPost(ctx, 250, 250, 46, !mut.has('lamp-off'));
  lampPost(ctx, 420, 250, 46, true);
  // signal
  rect(ctx, 528, 238, 7, 150, '#343a40');
  roundRect(ctx, 518, 196, 28, 62, 8, '#212529');
  circle(ctx, 532, 214, 8, mut.has('signal-colour') ? '#3a3f44' : '#e63946');
  circle(ctx, 532, 238, 8, mut.has('signal-colour') ? '#06d6a0' : '#3a3f44');
  // locomotive
  roundRect(ctx, 28, 288, 150, 78, 16, '#1d7874');
  rect(ctx, 132, 246, 62, 120, '#14524f');
  poly(ctx, [[126, 248], [200, 248], [188, 228], [138, 228]], '#0f3d3a');
  litWindow(ctx, 146, 262, 34, 36, true);
  rect(ctx, 64, 250, 24, 42, '#343a40');
  ellipse(ctx, 76, 248, 20, 8, '#212529');
  circle(ctx, 40, 326, 11, '#ffd60a');
  ctx.globalAlpha = 0.35; poly(ctx, [[40, 326], [0, 306], [0, 350]], '#ffd60a'); ctx.globalAlpha = 1;
  rect(ctx, 28, 356, 172, 12, '#e63946');
  // carriages
  for (let c = 0; c < 2; c++) {
    const cx = 212 + c * 172;
    roundRect(ctx, cx, 262, 160, 106, 14, c ? '#6a4c93' : '#9d4edd');
    rect(ctx, cx, 262, 160, 16, '#3d2b5c');
    rect(ctx, cx, 340, 160, 10, '#ffd166');
    for (let i = 0; i < 4; i++) {
      const wx = cx + 14 + i * 38;
      const dark = mut.has('window-dark') && c === 1 && i === 0;
      litWindow(ctx, wx, 288, 26, 34, !dark);
      if (!dark && (i + c) % 2 === 0) circle(ctx, wx + 13, 306, 7, '#5a3d5a');
    }
  }
  // wheels, one spoke fewer in the twin
  const wheel = (x, y, r, spokes) => {
    circle(ctx, x, y, r, '#212529'); circle(ctx, x, y, r * 0.72, '#495057');
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      strokeLine(ctx, x, y, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68, '#ced4da', 3.5);
    }
    circle(ctx, x, y, 6, '#ffd166');
  };
  wheel(76, 392, 30, 6); wheel(150, 398, 24, 6);
  wheel(300, 408, 26, mut.has('wheel-spoke') ? 5 : 6);
  wheel(430, 408, 26, 6); wheel(520, 408, 26, 6);
  // track and platform
  rect(ctx, 0, 430, 584, 8, '#8d99ae');
  for (let x = 6; x < 584; x += 30) rect(ctx, x, 438, 18, 7, '#5a3d2b');
  rect(ctx, 0, 448, 584, 48, '#6c5b7b');
  for (let x = 0; x < 584; x += 58) strokeLine(ctx, x, 448, x, 496, '#57486a', 3);
  if (!mut.has('suitcase-gone')) {
    roundRect(ctx, 140, 436, 60, 40, 8, '#bc6c25');
    rect(ctx, 140, 452, 60, 6, '#7c552f');
    ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(170, 436, 13, Math.PI, 0); ctx.stroke();
    circle(ctx, 158, 446, 5, '#ffd166'); circle(ctx, 186, 464, 5, '#ef476f');
  }
  // traveller with a scarf
  circle(ctx, 352, 424, 11, '#f2c29b');
  poly(ctx, [[338, 486], [366, 486], [360, 438], [344, 438]], '#118ab2');
  ellipse(ctx, 352, 414, 15, 5, '#2b2135'); rect(ctx, 343, 400, 18, 14, '#2b2135');
  roundRect(ctx, 338, 434, 28, 12, 6, mut.has('scarf-colour') ? '#e63946' : '#ffd166');
  rect(ctx, 356, 444, 9, 24, mut.has('scarf-colour') ? '#e63946' : '#ffd166');
  if (mut.has('cat-extra')) {
    ellipse(ctx, 470, 462, 21, 11, '#f4a261');
    circle(ctx, 489, 452, 9.5, '#f4a261');
    poly(ctx, [[482, 446], [485, 435], [490, 445]], '#f4a261');
    poly(ctx, [[491, 445], [497, 436], [499, 447]], '#f4a261');
    ctx.strokeStyle = '#f4a261'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(451, 460); ctx.quadraticCurveTo(434, 446, 441, 430); ctx.stroke();
  }
  crate(ctx, 36, 452, 38); barrel(ctx, 540, 450, 40, '#14524f');
  grain(ctx, rand, 160);
}

export const PAINTERS = {
  harbor: paintHarbor,
  market: paintMarket,
  greenhouse: paintGreenhouse,
  observatory: paintObservatory,
  train: paintTrain,
};
export function paintScene(sceneId, ctx, mutations, seed) {
  PAINTERS[sceneId](ctx, mutations, seed);
}
