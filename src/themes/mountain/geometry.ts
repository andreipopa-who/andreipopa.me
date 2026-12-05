/**
 * The piste map's drawing: which grade each chapter is, and where its run or
 * lift sits on the mountain. Keyed by chapter id, which is the same in every
 * language. Coordinates are in the map's viewBox (VIEW.w x VIEW.h); labels are
 * HTML positioned in the same units, so they scale with the drawing and never
 * drift into each other.
 */

export type Grade = 'green' | 'blue' | 'red' | 'redblack' | 'black' | 'lift';
export type RunColour = 'green' | 'blue' | 'red' | 'black';
export type Pt = [number, number];

export const COLOUR: Record<RunColour, string> = {
  green: '#187a3c',
  blue: '#1f63d6',
  red: '#e0262b',
  black: '#121212',
};

const GRADE_BY_CHAPTER: Record<string, Grade> = {
  kid: 'green',
  freelance: 'blue',
  fiansystem: 'red',
  squad4: 'lift',
  platforms: 'redblack',
  snyk: 'black',
  allin: 'lift',
};

export const gradeOf = (id: string): Grade => GRADE_BY_CHAPTER[id] ?? 'blue';

export const VIEW = { w: 1100, h: 1000 };

export interface Label {
  x: number;
  y: number;
  w: number;
  /** Right-align the label so it ends at x + w (for labels left of their line). */
  end?: boolean;
}

export type Geo =
  | { kind: 'run'; strokes: { d: string; colour: RunColour }[]; label: Label; here: Pt }
  | { kind: 'lift'; from: Pt; to: Pt; label: Label; here: Pt };

export const pointAt = (a: Pt, b: Pt, t: number): Pt => [
  Math.round((a[0] + (b[0] - a[0]) * t) * 10) / 10,
  Math.round((a[1] + (b[1] - a[1]) * t) * 10) / 10,
];

const LIFT1: [Pt, Pt] = [
  [540, 766],
  [580, 282],
];
const LIFT2: [Pt, Pt] = [
  [880, 766],
  [782, 114],
];

export const MAP: Record<string, Geo> = {
  kid: {
    kind: 'run',
    strokes: [{ d: 'M28 668 C66 694 104 730 160 764', colour: 'green' }],
    label: { x: 20, y: 556, w: 196 },
    here: [92, 714],
  },
  freelance: {
    kind: 'run',
    strokes: [{ d: 'M262 429 C232 497 226 565 248 620 S290 712 274 762', colour: 'blue' }],
    label: { x: 20, y: 414, w: 196 },
    here: [234, 540],
  },
  fiansystem: {
    kind: 'run',
    strokes: [{ d: 'M272 429 C330 486 346 576 328 645 S362 738 494 762', colour: 'red' }],
    label: { x: 372, y: 512, w: 158 },
    here: [338, 600],
  },
  squad4: {
    kind: 'lift',
    from: LIFT1[0],
    to: LIFT1[1],
    label: { x: 360, y: 366, w: 188, end: true },
    here: pointAt(LIFT1[0], LIFT1[1], 0.5),
  },
  platforms: {
    kind: 'run',
    strokes: [
      { d: 'M586 286 C650 362 676 452 672 520', colour: 'red' },
      { d: 'M672 520 C668 596 620 646 636 696 S676 752 690 764', colour: 'black' },
    ],
    label: { x: 690, y: 548, w: 140 },
    here: [672, 520],
  },
  snyk: {
    kind: 'run',
    strokes: [{ d: 'M592 278 C660 285 760 303 850 339 C950 384 1040 486 1050 610 S1060 736 1066 766', colour: 'black' }],
    label: { x: 872, y: 200, w: 214 },
    here: [985, 430],
  },
  allin: {
    kind: 'lift',
    from: LIFT2[0],
    to: LIFT2[1],
    label: { x: 874, y: 560, w: 156 },
    here: pointAt(LIFT2[0], LIFT2[1], 0.5),
  },
};

export const SUMMIT: { peak: Pt; label: Label } = {
  peak: [770, 81],
  label: { x: 806, y: 30, w: 290 },
};

/** Conifer clusters: [x, base y, scale]. */
export const TREES: [number, number, number][] = [
  // beginner area, between the green and blue runs
  [192, 834, 1], [208, 826, 0.85], [224, 836, 1.1], [242, 829, 0.8],
  // below the beginner run
  [40, 830, 1], [58, 822, 0.85], [76, 832, 1.1], [98, 826, 0.9], [120, 836, 0.8],
  // below the first data project
  [404, 706, 0.9], [422, 698, 1.1], [440, 708, 0.85], [460, 700, 1], [478, 710, 0.8],
  // valley floor, below the base stations
  [722, 820, 0.9], [740, 812, 1.05], [758, 822, 0.8], [778, 815, 0.95],
  [932, 818, 1], [950, 808, 0.85], [970, 820, 1.1], [990, 812, 0.9],
  [300, 900, 1], [318, 892, 0.8], [336, 902, 0.95],
  [620, 920, 0.9], [640, 912, 1.1], [658, 922, 0.8],
  [1010, 900, 1], [1030, 910, 0.85], [-90, 890, 1], [-70, 900, 0.8],
  [1092, 760, 0.9], [1110, 752, 1], [1128, 762, 0.8],
  // the apron under the headline column (desktop only, overflow)
  [-210, 930, 1.1], [-190, 922, 0.9], [-172, 932, 1],
  [-520, 960, 1], [-500, 952, 1.15], [-480, 962, 0.85],
];

export function treePath(x: number, y: number, s: number): string {
  const r = (n: number) => Math.round(n * 10) / 10;
  return [
    `M${r(x)} ${r(y - 30 * s)}L${r(x + 8 * s)} ${r(y - 15 * s)}L${r(x - 8 * s)} ${r(y - 15 * s)}Z`,
    `M${r(x)} ${r(y - 22 * s)}L${r(x + 11 * s)} ${r(y - 3 * s)}L${r(x - 11 * s)} ${r(y - 3 * s)}Z`,
    `M${r(x - 1.6 * s)} ${r(y - 3 * s)}h${r(3.2 * s)}v${r(4 * s)}h${r(-3.2 * s)}Z`,
  ].join('');
}

/** Small ticks across a lift line, like pylons on a printed trail map. */
export function pylonPath(a: Pt, b: Pt, ts: number[], half = 7): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * half;
  const ny = (dx / len) * half;
  return ts
    .map((t) => {
      const [x, y] = pointAt(a, b, t);
      return `M${Math.round((x - nx) * 10) / 10} ${Math.round((y - ny) * 10) / 10}L${Math.round((x + nx) * 10) / 10} ${Math.round((y + ny) * 10) / 10}`;
    })
    .join('');
}
