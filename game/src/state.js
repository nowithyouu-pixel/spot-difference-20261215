// Game state and rules: scoring, streaks, hints, stars, persistence.
import { SCENES, rankTitle } from './config.js';
import { differencesFor } from './differences.js';
import { paintScene } from './scenes.js';

export const state = {
  mode: 'play', // play | paused | help | scenes | complete | campaign | timeup
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  campaignScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: SCENES[0].seconds,
  elapsed: 0,
  lensOn: false,
  mouse: { x: 640, y: 360, inside: false },
  cursor: { x: 292, y: 248, active: false },
  hint: null, // {diff, until}
  wrongFlash: null, // {x, y, side, until}
  particles: [],
  popups: [],
  shakeUntil: 0,
  lastFindAt: 0,
  message: '',
  messageUntil: 0,
  stars: [0, 0, 0, 0, 0],
  best: loadBest(),
  frozen: false, // screenshot staging freezes the clock
};

function loadBest() {
  try { return JSON.parse(localStorage.getItem('twinlight-best') || '{}'); }
  catch { return {}; }
}
export function saveBest() {
  try { localStorage.setItem('twinlight-best', JSON.stringify(state.best)); } catch { /* private mode */ }
}
export function currentScene() { return SCENES[state.sceneIndex]; }
export function sceneDifferences() { return differencesFor(currentScene().id); }
export function remainingCount() { return sceneDifferences().length - state.found.size; }

// Prerender both panels once per scene; the twin carries every mutation.
export const panels = { original: null, twin: null };
export function renderPanels() {
  const scene = currentScene();
  const make = (mutations) => {
    const c = document.createElement('canvas');
    c.width = 584; c.height = 496;
    paintScene(scene.id, c.getContext('2d'), mutations, scene.seed);
    return c;
  };
  panels.original = make(new Set());
  panels.twin = make(new Set(sceneDifferences().map((d) => d.id)));
}

export function startScene(index, keepCampaign = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.streak = 0; state.bestStreak = 0; state.mistakes = 0;
  state.hintsLeft = 3; state.hintsUsed = 0;
  state.timeLeft = SCENES[index].seconds;
  state.elapsed = 0;
  state.hint = null; state.wrongFlash = null;
  state.particles = []; state.popups = [];
  state.mode = 'play';
  if (!keepCampaign) state.campaignScore = 0;
  state.score = state.campaignScore;
  renderPanels();
  say(`${SCENES[index].title} — find ${sceneDifferences().length} differences`);
}
export function say(words, seconds = 2.6) {
  state.message = words;
  state.messageUntil = performance.now() + seconds * 1000;
}
export function awardFind(diff, now) {
  state.found.add(diff.id);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.lastFindAt = now;
  const points = 100 + (state.streak - 1) * 25;
  state.score += points;
  state.popups.push({ x: diff.x, y: diff.y - 34, text: `+${points}`, until: now + 1300, colour: '#ffd60a' });
  burst(diff.x, diff.y);
  say(`Found: ${diff.label}${state.streak > 1 ? ` · streak ×${state.streak}` : ''}`);
  return points;
}
export function penaliseWrong(x, y, side, now) {
  state.mistakes += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrongFlash = { x, y, side, until: now + 650 };
  state.shakeUntil = now + 320;
  state.popups.push({ x, y: y - 30, text: '−5s', until: now + 1100, colour: '#ff5d73' });
  say('Not a difference — five seconds gone');
}
export function burst(x, y) {
  const colours = ['#ffd60a', '#ef476f', '#06d6a0', '#ffffff', '#ffb703'];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 55 + Math.random() * 120;
    state.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 34,
      born: performance.now(), life: 620 + Math.random() * 380,
      colour: colours[i % colours.length], size: 2.4 + Math.random() * 3,
    });
  }
}
export function useHint(now) {
  if (state.hintsLeft <= 0 || state.mode !== 'play') return null;
  const unfound = sceneDifferences().filter((d) => !state.found.has(d.id));
  if (!unfound.length) return null;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(state.campaignScore, state.score - 40);
  state.hint = { diff, until: now + 4200 };
  say('The light leans toward one difference… (−40)');
  return diff;
}
export function finishScene() {
  const timeBonus = Math.round(state.timeLeft) * 2;
  const cleanBonus = state.mistakes === 0 ? 250 : 0;
  const hintBonus = state.hintsUsed === 0 ? 150 : 0;
  state.score += timeBonus + cleanBonus + hintBonus;
  state.campaignScore = state.score;
  const scene = currentScene();
  let stars = 1;
  if (state.mistakes <= 2 && state.hintsUsed <= 1) stars = 2;
  if (state.mistakes === 0 && state.hintsUsed === 0 && state.timeLeft > scene.seconds * 0.25) stars = 3;
  state.stars[state.sceneIndex] = Math.max(state.stars[state.sceneIndex], stars);
  state.lastResult = { timeBonus, cleanBonus, hintBonus, stars };
  const prev = state.best[scene.id] || 0;
  if (state.score > prev) { state.best[scene.id] = state.score; saveBest(); }
  state.mode = state.sceneIndex === SCENES.length - 1 ? 'campaign' : 'complete';
}
export function campaignRank() { return rankTitle(state.campaignScore); }
export function totalStars() { return state.stars.reduce((a, b) => a + b, 0); }
