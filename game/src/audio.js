// WebAudio synth: no audio files, every sound is a few oscillators.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
function audioContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted) return;
  const ac = audioContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type; osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start); osc.stop(start + dur + 0.05);
}
export function playFind(streak) {
  const base = 523.25 * Math.pow(2, Math.min(streak, 10) / 12);
  tone(base, 0, 0.28, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.32, 'sine', 0.14);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
}
export function playWrong() {
  tone(160, 0, 0.22, 'sawtooth', 0.08);
  tone(120, 0.05, 0.26, 'sawtooth', 0.07);
}
export function playHint() {
  [880, 1174.66, 1567.98].forEach((f, i) => tone(f, i * 0.09, 0.4, 'sine', 0.09));
}
export function playClick() { tone(660, 0, 0.08, 'triangle', 0.07); }
export function playWin() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.15));
}
export function playLose() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.2, 0.5, 'triangle', 0.12));
}
export function playTick() { tone(1046.5, 0, 0.05, 'square', 0.035); }
