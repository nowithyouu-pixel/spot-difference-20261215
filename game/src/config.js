// Twinlight Atelier — shared layout, palette and scene catalogue.
export const VIEW = { w: 1280, h: 720 };
export const PANEL = { w: 584, h: 496, y: 112, leftX: 28, rightX: 668 };
export const INK = '#2b2135';
export const PAPER = '#f6ead2';
export const GOLD = '#ffb703';
export const ROSE = '#ef476f';
export const TEAL = '#118ab2';

export const SCENES = [
  { id: 'harbor', title: 'I · Harbor Dawn', sub: 'first light on the pier', seconds: 180, seed: 1103 },
  { id: 'market', title: 'II · Market Noon', sub: 'bunting over the stalls', seconds: 210, seed: 2207 },
  { id: 'greenhouse', title: 'III · Greenhouse Rain', sub: 'glass and leaves', seconds: 240, seed: 3313 },
  { id: 'observatory', title: 'IV · Observatory Dusk', sub: 'the dome wakes up', seconds: 270, seed: 4421 },
  { id: 'train', title: 'V · Night Train', sub: 'the last departure', seconds: 330, seed: 5531 },
];

export const BUTTONS = [
  { id: 'hint', label: '✦ Hint', x: 28, y: 634, w: 150, h: 46 },
  { id: 'lens', label: '◉ Magnifier', x: 192, y: 634, w: 190, h: 46 },
  { id: 'pause', label: '❚❚ Pause', x: 396, y: 634, w: 140, h: 46 },
  { id: 'help', label: '? Help', x: 550, y: 634, w: 120, h: 46 },
  { id: 'scenes', label: '▦ Paintings', x: 684, y: 634, w: 180, h: 46 },
  { id: 'sound', label: '♪ Sound', x: 878, y: 634, w: 150, h: 46 },
  { id: 'restart', label: '↺ Restart', x: 1042, y: 634, w: 210, h: 46 },
];

export function panelOrigin(side) {
  return { x: side === 0 ? PANEL.leftX : PANEL.rightX, y: PANEL.y };
}
export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
export function rankTitle(total) {
  if (total >= 9000) return 'Master of Twin Light';
  if (total >= 7000) return 'Atelier Virtuoso';
  if (total >= 5000) return 'Sharp-Eyed Painter';
  if (total >= 3000) return 'Gallery Apprentice';
  return 'Curious Visitor';
}
