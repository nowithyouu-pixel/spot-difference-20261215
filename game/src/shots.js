// Deterministic screenshot staging: ?shot=play|hard|hint|complete
// Stages real game state (found markers, timer, hint, lens) so the
// screenshots are honest renders of the game mid-hunt.
import { PANEL, panelOrigin } from './config.js';
import { state, startScene, sceneDifferences, finishScene } from './state.js';

function findFirst(n) {
  const diffs = sceneDifferences();
  for (let i = 0; i < n && i < diffs.length; i++) state.found.add(diffs[i].id);
  state.streak = n;
  state.bestStreak = n;
  state.lastFindAt = performance.now() - 2000;
}
export function stageShot(name) {
  state.frozen = true;
  if (/^scene[0-4]$/.test(name)) {
    startScene(Number(name.slice(5)), false);
    findFirst(3);
    state.timeLeft = 120;
    return true;
  }
  if (name === 'play') {
    startScene(0, false); // Harbor Dawn, 7 differences
    findFirst(4);
    state.score = 575;
    state.timeLeft = 72;
    state.message = 'Found: the lighthouse flag turned teal · streak ×4';
    state.messageUntil = performance.now() + 60000;
  } else if (name === 'hard') {
    startScene(4, false); // Night Train, 12 differences
    findFirst(7);
    state.score = 1240;
    state.mistakes = 1;
    state.timeLeft = 27; // red, pulsing: time pressure in frame
    state.message = 'Found: the engine puffs one ring less · streak ×7';
    state.messageUntil = performance.now() + 60000;
  } else if (name === 'hint') {
    startScene(2, false); // Greenhouse Rain, 9 differences
    findFirst(3);
    state.score = 410;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.timeLeft = 142;
    const target = sceneDifferences().find((d) => d.id === 'jar-colour');
    state.hint = { diff: target, until: performance.now() + 60000 };
    state.lensOn = true;
    const o = panelOrigin(1);
    state.mouse = { x: o.x + 150, y: o.y + 316, inside: true };
    state.message = 'The light leans toward one difference… (−40)';
    state.messageUntil = performance.now() + 60000;
  } else if (name === 'complete') {
    startScene(1, false); // Market Noon complete
    findFirst(8);
    state.score = 1250;
    state.timeLeft = 64;
    state.mistakes = 0;
    state.hintsUsed = 0;
    finishScene();
  } else {
    state.frozen = false;
    return false;
  }
  return true;
}
export function shotFromUrl() {
  const params = new URLSearchParams(location.search);
  return params.get('shot');
}
export { PANEL };
