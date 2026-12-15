// Twinlight Atelier — boot, clock and frame loop.
import { state, startScene } from './state.js';
import { drawFrame } from './render.js';
import { attachInput } from './input.js';
import { stageShot, shotFromUrl } from './shots.js';
import { playTick, playLose } from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
attachInput(canvas);
startScene(0, false);
const shot = shotFromUrl();
if (shot) stageShot(shot);

let previous = performance.now();
let lastWholeSecond = Math.ceil(state.timeLeft);
function frame(now) {
  const dt = Math.min(0.1, (now - previous) / 1000);
  previous = now;
  if (state.mode === 'play' && !state.frozen) {
    state.timeLeft -= dt;
    state.elapsed += dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.mode = 'timeup';
      playLose();
    }
  }
  drawFrame(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
