/**
 * Topo lens: turns story.chapters into routes on one drawn boulder.
 * The count is always derived from the chapters; nothing here assumes seven.
 */
import type { Chapter } from '../../content/types';
import type { TopoCopy } from './copy';

/** Tape colours for finished problems, in order. The current chapter is always red and dashed. */
const TAPES = [
  { fill: '#ffffff', ink: '#1c1e1d' }, // white
  { fill: '#f4c20d', ink: '#1c1e1d' }, // yellow
  { fill: '#1a8048', ink: '#ffffff' }, // green
  { fill: '#1f6fd1', ink: '#ffffff' }, // blue
  { fill: '#7b3fc4', ink: '#ffffff' }, // purple
  { fill: '#151515', ink: '#ffffff' }, // black
  { fill: '#e07a12', ink: '#1c1e1d' }, // orange
  { fill: '#8a5a2b', ink: '#ffffff' }, // brown
];
const PROJECT_TAPE = { fill: '#c62f1c', ink: '#ffffff' };

/** The boulder outline, clockwise from the left foot (viewBox units). */
export const OUTLINE: [number, number][] = [
  [296, 806],
  [306, 752],
  [334, 712],
  [388, 684],
  [452, 668],
  [522, 660],
  [570, 636],
  [600, 574],
  [628, 486],
  [660, 378],
  [704, 270],
  [760, 186],
  [818, 146], // summit
  [866, 154],
  [908, 196],
  [940, 272],
  [960, 384],
  [966, 520],
  [954, 668],
  [930, 806],
];
const SUMMIT = 12;
/** Where routes may top out: the skyline from just above the left foot to the summit. */
const SKYLINE = OUTLINE.slice(1, SUMMIT + 1);

const GROUND_Y = 806;
const START_Y = 770;
const START_X0 = 346;
const START_X1 = 912;

function pointAlong(path: [number, number][], f: number): [number, number] {
  const seg = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, f)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const t = seg[i] === 0 ? 0 : Math.min(1, d / seg[i]);
      const [x0, y0] = path[i];
      const [x1, y1] = path[i + 1];
      return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    }
    d -= seg[i];
  }
  return path[path.length - 1];
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export interface Route {
  /** 1-based problem number. */
  n: number;
  chapter: Chapter;
  grade: string;
  isProject: boolean;
  fill: string;
  ink: string;
  start: [number, number];
  end: [number, number];
  /** Cubic path from the start circle to the top. */
  d: string;
  /** Short perpendicular bar marking the top out. */
  topBar: string;
}

export function buildRoutes(chapters: Chapter[], c: TopoCopy): Route[] {
  const count = chapters.length;
  let step = 0;
  let tape = 0;
  return chapters.map((chapter, i) => {
    const t = count > 1 ? i / (count - 1) : 1;
    const isProject = Boolean(chapter.current);
    const grade = isProject ? c.project : c.grade(step++);
    const colour = isProject ? PROJECT_TAPE : TAPES[tape++ % TAPES.length];

    const sx = START_X0 + (START_X1 - START_X0) * t;
    const sy = START_Y;
    // Easier problems top out low on the left shoulder; harder ones climb to the summit.
    const [ex, ey] = pointAlong(SKYLINE, 0.1 + 0.9 * t ** 1.6);
    const rise = sy - ey;
    const sway = (i % 2 ? 1 : -1) * Math.min(22, rise * 0.12);
    const c1: [number, number] = [sx + sway, sy - rise * 0.4];
    const c2: [number, number] = [ex + (sx - ex) * 0.18 - sway * 0.6, ey + rise * 0.32];
    // The route stops a little below the lip so the top bar sits on the rock.
    const endY = ey + 12;
    const d = `M${r1(sx)} ${r1(sy)} C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(ex)} ${r1(endY)}`;
    // Top bar: perpendicular to the last tangent (c2 -> end).
    const tx = ex - c2[0];
    const ty = endY - c2[1];
    const len = Math.hypot(tx, ty) || 1;
    const px = (-ty / len) * 13;
    const py = (tx / len) * 13;
    const topBar = `M${r1(ex - px)} ${r1(endY - py)} L${r1(ex + px)} ${r1(endY + py)}`;

    return {
      n: i + 1,
      chapter,
      grade,
      isProject,
      fill: colour.fill,
      ink: colour.ink,
      start: [r1(sx), sy],
      end: [r1(ex), r1(endY)],
      d,
      topBar,
    };
  });
}

export const GEOMETRY = { GROUND_Y, START_Y };
