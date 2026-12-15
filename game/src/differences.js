// Every difference is data: where it hides, how big its hit circle is,
// and what kind of trick the twin painting is playing.
// Coordinates are in panel space (584 x 496), shared by both panels.
const d = (id, x, y, r, kind, label) => ({ id, x, y, r, kind, label });

export const DIFFERENCES = {
  harbor: [
    d('bird-gone', 468, 74, 30, 'missing', 'a gull has flown off'),
    d('sail-colour', 352, 318, 42, 'colour', 'the big sail changed colour'),
    d('lamp-lit', 96, 392, 30, 'lit', 'the pier lamp is lit'),
    d('flag-colour', 140, 128, 30, 'colour', 'the lighthouse flag turned teal'),
    d('crate-gone', 512, 438, 34, 'missing', 'a crate vanished from the pier'),
    d('window-lit', 502, 268, 28, 'lit', 'one harbour window glows'),
    d('buoy-extra', 160, 428, 30, 'extra', 'an extra buoy bobs in the water'),
  ],
  market: [
    d('clock-hands', 292, 92, 34, 'moved', 'the clock tells a different time'),
    d('awning-colour', 118, 252, 44, 'colour', 'the left awning changed colour'),
    d('cat-gone', 468, 452, 32, 'missing', 'the market cat slipped away'),
    d('bunting-flag', 398, 196, 30, 'colour', 'one bunting flag is violet now'),
    d('melon-count', 292, 392, 38, 'count', 'a melon is missing from the pile'),
    d('sign-letter', 492, 262, 34, 'colour', 'the bakery sign changed colour'),
    d('jar-extra', 330, 416, 30, 'extra', 'an extra honey jar appeared'),
    d('bird-extra', 74, 96, 28, 'extra', 'a pigeon joined the roof'),
  ],
  greenhouse: [
    d('butterfly-gone', 150, 150, 30, 'missing', 'the butterfly is gone'),
    d('flower-colour', 452, 356, 36, 'colour', 'the tall flower turned blue'),
    d('can-moved', 96, 442, 36, 'moved', 'the watering can moved'),
    d('lamp-off', 292, 108, 32, 'lit', 'the hanging lamp went dark'),
    d('pot-extra', 516, 448, 32, 'extra', 'an extra terracotta pot'),
    d('leaf-count', 240, 300, 40, 'count', 'the monstera lost a leaf'),
    d('jar-colour', 392, 196, 30, 'colour', 'a shelf jar turned amber'),
    d('snail-extra', 330, 462, 28, 'extra', 'a snail arrived on the path'),
    d('pane-crack', 500, 120, 32, 'extra', 'a crack appeared in the glass'),
  ],
  observatory: [
    d('star-gone', 96, 70, 28, 'missing', 'a bright star winked out'),
    d('moon-phase', 492, 84, 38, 'colour', 'the moon is fuller in the twin'),
    d('dome-window', 250, 210, 30, 'lit', 'the dome window glows'),
    d('telescope-angle', 360, 250, 44, 'moved', 'the telescope tilted'),
    d('cabin-window', 118, 392, 30, 'lit', 'a cabin window lit up'),
    d('comet-extra', 410, 140, 36, 'extra', 'a comet streaks the twin sky'),
    d('pine-gone', 532, 380, 34, 'missing', 'a pine tree is missing'),
    d('dish-colour', 452, 330, 34, 'colour', 'the dish light turned green'),
    d('fence-lamp', 210, 452, 28, 'lit', 'a fence lamp switched on'),
    d('owl-extra', 66, 300, 30, 'extra', 'an owl watches from the branch'),
  ],
  train: [
    d('station-clock', 292, 96, 34, 'moved', 'the station clock moved on'),
    d('sign-colour', 120, 168, 42, 'colour', 'the station sign changed colour'),
    d('window-dark', 392, 300, 32, 'lit', 'one carriage window went dark'),
    d('signal-colour', 532, 238, 30, 'colour', 'the signal turned green'),
    d('suitcase-gone', 170, 452, 36, 'missing', 'a suitcase vanished'),
    d('cat-extra', 470, 452, 30, 'extra', 'a cat sits on the platform'),
    d('steam-count', 96, 210, 40, 'count', 'the engine puffs one ring less'),
    d('lamp-off', 250, 196, 30, 'lit', 'a platform lamp went out'),
    d('star-gone', 452, 62, 26, 'missing', 'a star is missing'),
    d('poster-colour', 500, 150, 32, 'colour', 'the poster changed colour'),
    d('wheel-spoke', 300, 408, 36, 'count', 'a wheel lost a spoke'),
    d('scarf-colour', 352, 452, 30, 'colour', 'the traveller scarf turned red'),
  ],
};

export function differencesFor(sceneId) { return DIFFERENCES[sceneId] || []; }
export function hitDifference(sceneId, x, y, foundIds) {
  let best = null;
  for (const diff of differencesFor(sceneId)) {
    if (foundIds.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && (!best || dist < best.dist)) best = { diff, dist };
  }
  return best ? best.diff : null;
}
export function totalDifferences() {
  return Object.values(DIFFERENCES).reduce((n, list) => n + list.length, 0);
}
