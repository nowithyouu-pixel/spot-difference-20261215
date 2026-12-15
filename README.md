# Twinlight Atelier — five paintings, two lights

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nowithyouu-pixel/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nowithyouu-pixel/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game in a painter's atelier. Five richly painted scenes
hang twice, side by side: the original and its twin. The twin hides
differences — missing, extra, recoloured, moved, lit or unlit details — and
the clock is draining.

## Paintings

1. **Harbor Dawn** — 7 differences
2. **Market Noon** — 8 differences
3. **Greenhouse Rain** — 9 differences
4. **Observatory Dusk** — 10 differences
5. **Night Train** — 12 differences, the subtlest

## Features

- Click either painting to mark; rings appear on both panels with a particle
  burst, a rising chime and a streak multiplier (+25 per find in a row)
- Wrong clicks cost 5 seconds, shake the frame and break the streak
- Draining timer bar that pulses red under 30 seconds, with tick sounds
- Hint button (3 per painting) spotlights a quadrant and pulses a ring near
  an unfound difference, for −40 points
- Magnifier lens (Shift, button or mouse wheel) zooming both panels at the
  mirrored position
- Keyboard play: arrow-key reticle mirrored on both panels, Enter to mark,
  H hint, P pause, M mute
- Pause, help and painting-select overlays; 1–3 stars per painting for speed,
  a clean hunt and no hints; campaign rank title and best scores in
  localStorage
- Every scene is procedurally painted on canvas and every sound is a
  WebAudio synth — no external assets, no network

## Run

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

## Layout

- `game/index.html` — the stage
- `game/src/config.js` — layout, palette, scene catalogue
- `game/src/differences.js` — every difference as data, with hit circles
- `game/src/scenes.js` — the five scene painters (twin = mutations applied)
- `game/src/paint-kit.js` — deterministic painting helpers
- `game/src/state.js` — rules, scoring, stars, persistence
- `game/src/render.js` — HUD, panels, markers, lens, overlays
- `game/src/input.js` — mouse, wheel and keyboard
- `game/src/audio.js` — WebAudio synth sounds
- `game/src/shots.js` — deterministic screenshot staging (`?shot=play` …)
- `main.ts` — hand-in: copies `game/` + `screenshots/`, writes `dossier.json`

MIT licensed.
