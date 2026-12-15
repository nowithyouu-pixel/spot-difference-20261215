// Small deterministic painting helpers shared by every scene painter.
// Both panels call the same painter with the same seed, so the twin is
// pixel-identical except where a mutation deliberately changes it.
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function skyGradient(ctx, stops, w = 584, h = 496) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
export function rect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour; ctx.fillRect(x, y, w, h);
}
export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}
export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}
export function strokeLine(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
export function cloud(ctx, x, y, s, colour) {
  ellipse(ctx, x, y, 34 * s, 13 * s, colour);
  ellipse(ctx, x - 22 * s, y + 4 * s, 22 * s, 10 * s, colour);
  ellipse(ctx, x + 24 * s, y + 4 * s, 24 * s, 10 * s, colour);
  ellipse(ctx, x + 2 * s, y - 8 * s, 20 * s, 11 * s, colour);
}
export function bird(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y);
  ctx.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  ctx.stroke();
}
export function star(ctx, x, y, r, colour) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y],
    [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28],
    [x - r, y], [x - r * 0.28, y - r * 0.28]], colour);
}
export function litWindow(ctx, x, y, w, h, lit, frame = '#3a2b3f') {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd166' : '#5b7a99');
  if (lit) { ctx.globalAlpha = 0.35; circle(ctx, x + w / 2, y + h / 2, w * 0.9, '#ffd166'); ctx.globalAlpha = 1; }
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}
export function lampPost(ctx, x, y, h, lit, pole = '#2f2a3a') {
  rect(ctx, x - 2, y - h, 4, h, pole);
  circle(ctx, x, y - h - 6, 8, pole);
  circle(ctx, x, y - h - 6, 5.5, lit ? '#ffe29a' : '#8d99ae');
  if (lit) { ctx.globalAlpha = 0.4; circle(ctx, x, y - h - 6, 20, '#ffd166'); ctx.globalAlpha = 1; }
}
export function pineTree(ctx, x, y, s, dark = '#1d4a3a', light = '#2a6b4f') {
  rect(ctx, x - 3 * s, y - 14 * s, 6 * s, 14 * s, '#5a3d2b');
  poly(ctx, [[x - 24 * s, y - 10 * s], [x + 24 * s, y - 10 * s], [x, y - 52 * s]], dark);
  poly(ctx, [[x - 19 * s, y - 34 * s], [x + 19 * s, y - 34 * s], [x, y - 72 * s]], light);
  poly(ctx, [[x - 13 * s, y - 56 * s], [x + 13 * s, y - 56 * s], [x, y - 90 * s]], dark);
}
export function crate(ctx, x, y, s, colour = '#b07d4f') {
  rect(ctx, x, y, s, s, colour);
  ctx.strokeStyle = '#7c552f'; ctx.lineWidth = 2.5;
  ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);
  strokeLine(ctx, x, y, x + s, y + s, '#7c552f', 2);
  strokeLine(ctx, x + s, y, x, y + s, '#7c552f', 2);
}
export function barrel(ctx, x, y, s, colour = '#8a5a3b') {
  roundRect(ctx, x, y, s * 0.8, s, 6, colour);
  rect(ctx, x, y + s * 0.22, s * 0.8, 3, '#5f3d26');
  rect(ctx, x, y + s * 0.68, s * 0.8, 3, '#5f3d26');
}
export function flower(ctx, x, y, petal, centre = '#ffd166', s = 1) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circle(ctx, x, y, 4 * s, centre);
}
export function textLabel(ctx, words, x, y, size, colour, align = 'center', weight = 700) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(words, x, y);
}
export function grain(ctx, rand, n, w = 584, h = 496) {
  ctx.globalAlpha = 0.05;
  for (let i = 0; i < n; i++) {
    rect(ctx, rand() * w, rand() * h, 2, 2, rand() > 0.5 ? '#ffffff' : '#000000');
  }
  ctx.globalAlpha = 1;
}
