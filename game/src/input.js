// Mouse, wheel and keyboard: marking, lens, hints and overlays.
import { PANEL, BUTTONS, SCENES, panelOrigin, clamp } from './config.js';
import { state, startScene, awardFind, penaliseWrong, useHint, finishScene, remainingCount } from './state.js';
import { hitDifference } from './differences.js';
import { overlayButtons } from './render.js';
import * as sfx from './audio.js';

export function markAt(side, localX, localY) {
  if (state.mode !== 'play') return;
  const now = performance.now();
  const diff = hitDifference(SCENES[state.sceneIndex].id, localX, localY, state.found);
  if (diff) {
    awardFind(diff, now);
    sfx.playFind(state.streak);
    if (remainingCount() === 0) {
      finishScene();
      sfx.playWin();
    }
  } else {
    penaliseWrong(localX, localY, side, now);
    sfx.playWrong();
    if (state.timeLeft <= 0) { state.mode = 'timeup'; sfx.playLose(); }
  }
}

function pressButton(id) {
  sfx.playClick();
  if (id === 'hint') { if (useHint(performance.now())) sfx.playHint(); }
  else if (id === 'lens') state.lensOn = !state.lensOn;
  else if (id === 'pause') { if (state.mode === 'play') state.mode = 'paused'; }
  else if (id === 'help') state.mode = 'help';
  else if (id === 'scenes') state.mode = 'scenes';
  else if (id === 'sound') sfx.setMuted(!sfx.isMuted());
  else if (id === 'restart') startScene(state.sceneIndex);
  else if (id === 'resume' || id === 'close') state.mode = 'play';
  else if (id === 'next') startScene(Math.min(state.sceneIndex + 1, SCENES.length - 1));
  else if (id === 'replay') startScene(state.sceneIndex, false);
  else if (id === 'again') { state.stars = [0, 0, 0, 0, 0]; startScene(0, false); }
  else if (id.startsWith('scene-')) startScene(Number(id.slice(6)), false);
}

export function attachInput(canvas) {
  const toView = (event) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - r.left) * (canvas.width / r.width),
      y: (event.clientY - r.top) * (canvas.height / r.height),
    };
  };
  canvas.addEventListener('pointermove', (event) => {
    const p = toView(event);
    state.mouse = { x: p.x, y: p.y, inside: true };
    if (event.shiftKey) state.lensOn = true;
  });
  canvas.addEventListener('pointerleave', () => { state.mouse.inside = false; });
  canvas.addEventListener('pointerdown', (event) => {
    const p = toView(event);
    state.mouse = { x: p.x, y: p.y, inside: true };
    if (state.mode !== 'play') {
      const hit = overlayButtons().find((b) =>
        p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
      if (hit) pressButton(hit.id);
      return;
    }
    const btn = BUTTONS.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
    if (btn) { pressButton(btn.id); return; }
    for (const side of [0, 1]) {
      const o = panelOrigin(side);
      if (p.x >= o.x && p.x <= o.x + PANEL.w && p.y >= o.y && p.y <= o.y + PANEL.h) {
        state.cursor = { x: p.x - o.x, y: p.y - o.y, active: false };
        markAt(side, p.x - o.x, p.y - o.y);
        return;
      }
    }
  });
  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    state.lensOn = event.deltaY < 0 ? true : state.lensOn;
    if (event.deltaY > 60) state.lensOn = false;
  }, { passive: false });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 26 : 13;
    if (key === 'shift') state.lensOn = true;
    else if (key === 'arrowleft') { state.cursor.x = clamp(state.cursor.x - step, 0, PANEL.w); state.cursor.active = true; event.preventDefault(); }
    else if (key === 'arrowright') { state.cursor.x = clamp(state.cursor.x + step, 0, PANEL.w); state.cursor.active = true; event.preventDefault(); }
    else if (key === 'arrowup') { state.cursor.y = clamp(state.cursor.y - step, 0, PANEL.h); state.cursor.active = true; event.preventDefault(); }
    else if (key === 'arrowdown') { state.cursor.y = clamp(state.cursor.y + step, 0, PANEL.h); state.cursor.active = true; event.preventDefault(); }
    else if (key === 'enter' || key === ' ') {
      if (state.mode === 'play') markAt(0, state.cursor.x, state.cursor.y);
      event.preventDefault();
    }
    else if (key === 'h') pressButton('hint');
    else if (key === 'l') pressButton('lens');
    else if (key === 'm') pressButton('sound');
    else if (key === 'p' || key === 'escape') {
      if (state.mode === 'play') state.mode = 'paused';
      else if (state.mode === 'paused' || state.mode === 'help' || state.mode === 'scenes') state.mode = 'play';
    }
    else if (key >= '1' && key <= '5' && state.mode === 'scenes') pressButton(`scene-${Number(key) - 1}`);
  });
  window.addEventListener('keyup', (event) => {
    if (event.key === 'Shift' && !state.lensLocked) state.lensOn = false;
  });
}
