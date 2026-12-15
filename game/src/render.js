// All drawing: atelier frame, HUD, panels, markers, lens, overlays.
import { VIEW, PANEL, BUTTONS, SCENES, panelOrigin, formatClock, clamp } from './config.js';
import { state, panels, currentScene, sceneDifferences, remainingCount, campaignRank, totalStars } from './state.js';
import { isMuted } from './audio.js';

function font(size, weight = 700, family = "Georgia, 'Times New Roman', serif") {
  return `${weight} ${size}px ${family}`;
}
function label(ctx, words, x, y, size, colour, align = 'center', weight = 700) {
  ctx.fillStyle = colour; ctx.font = font(size, weight);
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(words, x, y);
}
function pill(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); }
}

export function overlayButtons() {
  if (state.mode === 'complete') return [
    { id: 'next', label: 'Next painting →', x: 520, y: 520, w: 240, h: 54 },
    { id: 'replay', label: '↺ Replay', x: 380, y: 520, w: 130, h: 54 },
  ];
  if (state.mode === 'campaign') return [
    { id: 'again', label: '↺ Paint again', x: 440, y: 540, w: 190, h: 54 },
    { id: 'scenes', label: '▦ Paintings', x: 650, y: 540, w: 190, h: 54 },
  ];
  if (state.mode === 'timeup') return [
    { id: 'replay', label: '↺ Try again', x: 545, y: 470, w: 190, h: 54 },
    { id: 'scenes', label: '▦ Paintings', x: 545, y: 536, w: 190, h: 54 },
  ];
  if (state.mode === 'paused') return [
    { id: 'resume', label: '▶ Resume', x: 545, y: 400, w: 190, h: 54 },
    { id: 'scenes', label: '▦ Paintings', x: 545, y: 466, w: 190, h: 54 },
  ];
  if (state.mode === 'help') return [
    { id: 'close', label: 'Back to the hunt', x: 520, y: 566, w: 240, h: 52 },
  ];
  if (state.mode === 'scenes') return SCENES.map((s, i) => ({
    id: `scene-${i}`, label: s.title, x: 90 + i * 224, y: 300, w: 200, h: 190,
  })).concat([{ id: 'close', label: '← Back', x: 560, y: 540, w: 160, h: 50 }]);
  return [];
}

function drawHud(ctx, now) {
  label(ctx, 'TWINLIGHT ATELIER', 30, 26, 21, '#ffd166', 'left', 800);
  label(ctx, `${currentScene().title} — ${currentScene().sub}`, 30, 56, 19, '#f6ead2', 'left', 400);
  const found = state.found.size, total = sceneDifferences().length;
  pill(ctx, 412, 10, 456, 58, '#fff3d6', '#ffb703');
  label(ctx, `${found} found · ${total - found} to go`, 640, 40, 36, '#2b2135', 'center', 800);
  // progress pips
  for (let i = 0; i < total; i++) {
    ctx.beginPath(); ctx.arc(640 + (i - (total - 1) / 2) * 30, 84, 9, 0, Math.PI * 2);
    ctx.fillStyle = i < found ? '#06d6a0' : 'rgba(246,234,210,0.28)'; ctx.fill();
    ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 2; ctx.stroke();
  }
  label(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, 1250, 28, 27, '#ffffff', 'right', 800);
  const urgent = state.timeLeft <= 30 && state.mode === 'play';
  const pulse = urgent && Math.sin(now / 160) > 0;
  label(ctx, `⏱ ${formatClock(state.timeLeft)}`, 1250, 62, 30, pulse ? '#ff5d73' : '#ffd166', 'right', 800);
  if (state.streak >= 2) label(ctx, `🔥 streak ×${state.streak}`, 30, 86, 19, '#ffb703', 'left', 800);
  if (state.mistakes > 0) label(ctx, `✗ ${state.mistakes}`, 1250, 90, 18, '#ff8fa3', 'right', 700);
  // draining timer bar
  const frac = clamp(state.timeLeft / currentScene().seconds, 0, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(0, 102, VIEW.w, 8);
  ctx.fillStyle = urgent ? (pulse ? '#ff2038' : '#ef476f') : '#06d6a0';
  ctx.fillRect(0, 102, VIEW.w * frac, 8);
}

function drawPanel(ctx, side, now) {
  const { x, y } = panelOrigin(side);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x - 7, y - 7, PANEL.w + 14, PANEL.h + 14);
  ctx.restore();
  ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 7, y - 7, PANEL.w + 14, PANEL.h + 14);
  ctx.drawImage(side === 0 ? panels.original : panels.twin, x, y);
  pill(ctx, x + 12, y + 10, 118, 30, 'rgba(43,33,53,0.82)');
  label(ctx, side === 0 ? 'ORIGINAL' : '✦ TWIN', x + 71, y + 26, 16, '#ffd166', 'center', 800);
  // hint spotlight quadrant
  if (state.hint && now < state.hint.until) {
    const d = state.hint.diff;
    const qx = d.x < PANEL.w / 2 ? x : x + PANEL.w / 2;
    const qy = d.y < PANEL.h / 2 ? y : y + PANEL.h / 2;
    ctx.fillStyle = 'rgba(20,12,40,0.38)';
    ctx.fillRect(x, y, PANEL.w, qy - y);
    ctx.fillRect(x, qy + PANEL.h / 2, PANEL.w, y + PANEL.h - (qy + PANEL.h / 2));
    ctx.fillRect(x, qy, qx - x, PANEL.h / 2);
    ctx.fillRect(qx + PANEL.w / 2, qy, x + PANEL.w - (qx + PANEL.w / 2), PANEL.h / 2);
    ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
    ctx.strokeRect(qx + 4, qy + 4, PANEL.w / 2 - 8, PANEL.h / 2 - 8);
    ctx.setLineDash([]);
    const rr = 52 + Math.sin(now / 220) * 9;
    ctx.strokeStyle = 'rgba(255,214,10,0.95)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x + d.x, y + d.y, rr, 0, Math.PI * 2); ctx.stroke();
    label(ctx, '✦', x + d.x, y + d.y - rr - 14, 26, '#ffd60a');
  }
  // found markers on both panels
  for (const diff of sceneDifferences()) {
    if (!state.found.has(diff.id)) continue;
    const mx = x + diff.x, my = y + diff.y;
    const fresh = now - state.lastFindAt < 500;
    const r = 27 + (fresh ? Math.sin(now / 60) * 3 : 0);
    ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(6,214,160,0.20)'; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = '#06d6a0'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd60a'; ctx.fill();
  }
  // wrong-click X
  if (state.wrongFlash && now < state.wrongFlash.until) {
    const w = state.wrongFlash;
    ctx.strokeStyle = '#ff2038'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (const [dx, dy] of [[-16, -16], [16, -16]]) {
      ctx.beginPath();
      ctx.moveTo(x + w.x + dx, y + w.y + dy);
      ctx.lineTo(x + w.x - dx, y + w.y - dy);
      ctx.stroke();
    }
  }
  // keyboard reticle, mirrored
  if (state.cursor.active && state.mode === 'play') {
    const cx = x + state.cursor.x, cy = y + state.cursor.y;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.stroke();
    for (const [dx, dy] of [[-26, 0], [26, 0], [0, -26], [0, 26]]) {
      ctx.beginPath(); ctx.moveTo(cx + dx * 0.7, cy + dy * 0.7);
      ctx.lineTo(cx + dx, cy + dy); ctx.stroke();
    }
    circleDot(ctx, cx, cy, 3, '#ef476f');
  }
}
function circleDot(ctx, x, y, r, colour) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour; ctx.fill();
}

function drawLens(ctx) {
  if (!state.lensOn || state.mode !== 'play') return;
  const m = state.mouse;
  let side = -1, lx = 0, ly = 0;
  for (const s of [0, 1]) {
    const o = panelOrigin(s);
    if (m.x >= o.x && m.x <= o.x + PANEL.w && m.y >= o.y && m.y <= o.y + PANEL.h) {
      side = s; lx = m.x - o.x; ly = m.y - o.y;
    }
  }
  if (side < 0 && state.cursor.active) { side = 0; lx = state.cursor.x; ly = state.cursor.y; }
  if (side < 0) return;
  const R = 98, zoom = 2.15;
  for (const s of [0, 1]) {
    const o = panelOrigin(s);
    const cx = o.x + lx, cy = o.y + ly;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const src = R * 2 / zoom;
    ctx.drawImage(s === 0 ? panels.original : panels.twin,
      lx - src / 2, ly - src / 2, src, src, cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = s === side ? '#ffd60a' : 'rgba(255,214,10,0.65)';
    ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = '#2b2135'; ctx.lineWidth = 2; ctx.stroke();
    circleDot(ctx, cx, cy, 3.5, '#ef476f');
    pill(ctx, cx - 52, cy - R - 34, 104, 28, 'rgba(43,33,53,0.88)');
    label(ctx, s === 0 ? 'ORIGINAL ×2' : 'TWIN ×2', cx, cy - R - 19, 15, '#ffd166', 'center', 800);
  }
}

function drawButtons(ctx) {
  for (const b of BUTTONS) {
    let text = b.label;
    if (b.id === 'hint') text = `✦ Hint (${state.hintsLeft})`;
    if (b.id === 'lens') text = state.lensOn ? '◉ Lens ON' : '◉ Magnifier';
    if (b.id === 'sound') text = isMuted() ? '♪ Muted' : '♪ Sound';
    const active = (b.id === 'lens' && state.lensOn) || (b.id === 'hint' && state.hint);
    pill(ctx, b.x, b.y, b.w, b.h, active ? '#ffb703' : 'rgba(246,234,210,0.94)', '#8a5a2b');
    label(ctx, text, b.x + b.w / 2, b.y + b.h / 2 + 1, 21, '#2b2135', 'center', 800);
  }
  label(ctx, 'Click either painting to mark · Shift = lens · Arrows + Enter · H hint · P pause · M mute',
    640, 702, 16, 'rgba(246,234,210,0.75)', 'center', 400);
}

function drawParticlesAndPopups(ctx, now) {
  state.particles = state.particles.filter((p) => now - p.born < p.life);
  for (const side of [0, 1]) {
    const o = panelOrigin(side);
    for (const p of state.particles) {
      const t = (now - p.born) / 1000;
      const px = o.x + p.x + p.vx * t, py = o.y + p.y + p.vy * t + 130 * t * t;
      ctx.globalAlpha = clamp(1 - (now - p.born) / p.life, 0, 1);
      circleDot(ctx, px, py, p.size, p.colour);
    }
  }
  ctx.globalAlpha = 1;
  state.popups = state.popups.filter((p) => now < p.until);
  for (const side of [0, 1]) {
    const o = panelOrigin(side);
    for (const p of state.popups) {
      const rise = (1300 - (p.until - now)) / 22;
      label(ctx, p.text, o.x + p.x, o.y + p.y - rise, 30, p.colour, 'center', 800);
    }
  }
}

function card(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(18,10,32,0.62)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 24);
  ctx.fillStyle = '#fff6e0'; ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.stroke();
}
function starsRow(ctx, cx, y, n, size = 44) {
  for (let i = 0; i < 3; i++)
    label(ctx, i < n ? '★' : '☆', cx + (i - 1) * (size + 14), y, size,
      i < n ? '#ffb703' : '#cbbfa5', 'center', 800);
}
function drawOverlayButtons(ctx) {
  for (const b of overlayButtons()) {
    if (state.mode === 'scenes' && b.id.startsWith('scene-')) continue;
    pill(ctx, b.x, b.y, b.w, b.h, '#2b2135', '#ffb703');
    label(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 22, '#ffd166', 'center', 800);
  }
}
function drawOverlay(ctx) {
  const r = state.lastResult || { timeBonus: 0, cleanBonus: 0, hintBonus: 0, stars: 1 };
  if (state.mode === 'complete' || state.mode === 'campaign') {
    const campaign = state.mode === 'campaign';
    card(ctx, 350, 128, 580, 470);
    label(ctx, campaign ? '✦ CAMPAIGN COMPLETE ✦' : '✦ PAINTING COMPLETE ✦', 640, 182, 34, '#2b2135', 'center', 800);
    label(ctx, campaign ? 'All five twin paintings solved' : `${currentScene().title} — every difference found`,
      640, 222, 20, '#6d597a', 'center', 400);
    starsRow(ctx, 640, 278, campaign ? Math.round(totalStars() / 5) : r.stars, 52);
    if (campaign) label(ctx, `${totalStars()} of 15 stars`, 640, 322, 20, '#6d597a');
    label(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, 640, campaign ? 372 : 352, 44, '#118ab2', 'center', 800);
    if (campaign) {
      label(ctx, `Rank: ${campaignRank()}`, 640, 424, 28, '#9d4edd', 'center', 800);
      label(ctx, `Best streak ×${state.bestStreak} · mistakes ${state.mistakes}`, 640, 466, 20, '#6d597a');
    } else {
      label(ctx, `Time bonus +${r.timeBonus} · clean hunt +${r.cleanBonus} · no hints +${r.hintBonus}`,
        640, 404, 20, '#6d597a');
      label(ctx, `${formatClock(state.timeLeft)} left · mistakes ${state.mistakes} · hints used ${state.hintsUsed}`,
        640, 440, 20, '#6d597a');
      label(ctx, `Next: ${SCENES[state.sceneIndex + 1].title}`, 640, 478, 22, '#9d4edd', 'center', 800);
    }
    drawOverlayButtons(ctx);
  } else if (state.mode === 'paused') {
    card(ctx, 440, 220, 400, 330);
    label(ctx, '❚❚ PAUSED', 640, 290, 40, '#2b2135', 'center', 800);
    label(ctx, `${state.found.size} found · ${remainingCount()} to go · ${formatClock(state.timeLeft)} left`,
      640, 342, 21, '#6d597a');
    drawOverlayButtons(ctx);
  } else if (state.mode === 'timeup') {
    card(ctx, 420, 200, 440, 420);
    label(ctx, '⏱ TIME UP', 640, 272, 42, '#e63946', 'center', 800);
    label(ctx, `You found ${state.found.size} of ${sceneDifferences().length} differences.`, 640, 330, 22, '#2b2135');
    label(ctx, 'The twin keeps its secrets… this time.', 640, 366, 20, '#6d597a', 'center', 400);
    label(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, 640, 420, 32, '#118ab2', 'center', 800);
    drawOverlayButtons(ctx);
  } else if (state.mode === 'help') {
    card(ctx, 300, 110, 680, 530);
    label(ctx, 'HOW TO HUNT', 640, 162, 36, '#2b2135', 'center', 800);
    const lines = [
      'Two paintings hang side by side. The twin hides differences:',
      'missing, extra, recoloured, moved, lit or unlit details.',
      '',
      '• Click either painting to mark a difference.',
      '• A wrong click costs 5 seconds and breaks your streak.',
      '• Streaks pay more: each find in a row adds +25.',
      '• Hint (H) spotlights one quadrant for −40 points.',
      '• Magnifier: hold Shift, press the button, or scroll.',
      '• Keyboard: arrows move the reticle, Enter marks.',
      '• Finish fast, clean and hint-free for three stars.',
    ];
    lines.forEach((line, i) => label(ctx, line, 640, 212 + i * 34, 21, '#3d2b4f', 'center', 400));
    drawOverlayButtons(ctx);
  } else if (state.mode === 'scenes') {
    card(ctx, 60, 150, 1160, 470);
    label(ctx, '▦ THE FIVE PAINTINGS', 640, 206, 36, '#2b2135', 'center', 800);
    label(ctx, 'Difficulty rises: more differences, subtler tricks.', 640, 244, 20, '#6d597a', 'center', 400);
    SCENES.forEach((s, i) => {
      const b = overlayButtons()[i];
      const hues = ['#fc8a6b', '#e9c46a', '#a7c4bc', '#3b2d5c', '#274060'];
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 18);
      ctx.fillStyle = hues[i]; ctx.fill();
      ctx.strokeStyle = i === state.sceneIndex ? '#ffd60a' : '#8a5a2b';
      ctx.lineWidth = i === state.sceneIndex ? 5 : 2.5; ctx.stroke();
      label(ctx, s.title.split('·')[1].trim(), b.x + b.w / 2, b.y + 42, 23, '#ffffff', 'center', 800);
      label(ctx, `${differencesCount(i)} differences`, b.x + b.w / 2, b.y + 78, 19, '#fff6e0');
      label(ctx, formatClock(s.seconds), b.x + b.w / 2, b.y + 106, 19, '#fff6e0');
      starsRow(ctx, b.x + b.w / 2, b.y + 146, state.stars[i], 30);
    });
    drawOverlayButtons(ctx);
  }
}
function differencesCount(i) {
  return [7, 8, 9, 10, 12][i];
}

export function drawFrame(ctx, now) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, '#2b2135'); g.addColorStop(0.6, '#3d2b4f'); g.addColorStop(1, '#241a30');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  // wallpaper diamonds
  ctx.fillStyle = 'rgba(255,183,3,0.07)';
  for (let x = 20; x < VIEW.w; x += 64)
    for (let y = 20; y < VIEW.h; y += 64) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10); ctx.restore();
    }
  ctx.save();
  if (now < state.shakeUntil) {
    const k = (state.shakeUntil - now) / 320;
    ctx.translate(Math.sin(now / 18) * 7 * k, Math.cos(now / 23) * 4 * k);
  }
  drawHud(ctx, now);
  drawPanel(ctx, 0, now);
  drawPanel(ctx, 1, now);
  drawLens(ctx);
  drawParticlesAndPopups(ctx, now);
  if (state.message && now < state.messageUntil && state.mode === 'play') {
    pill(ctx, 330, 609, 620, 24, 'rgba(43,33,53,0.92)', '#ffb703');
    label(ctx, state.message, 640, 622, 16, '#ffd166', 'center', 700);
  }
  drawButtons(ctx);
  ctx.restore();
  if (state.mode !== 'play') drawOverlay(ctx);
}
