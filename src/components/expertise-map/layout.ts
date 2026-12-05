/**
 * Build-time layout of the expertise map: root → industries → projects → tech
 * leaves, packed with d3-hierarchy. Runs in the component frontmatter only; the
 * page ships plain SVG and no d3.
 */
import { hierarchy, pack, type HierarchyCircularNode } from 'd3-hierarchy';
import type { Expertise, Layer, Tech } from '../../content/expertise-types';
import type { Lang } from '../../content/types';

/** Stack order everywhere: from the screen down to the metal, then the craft around it. */
export const LAYERS: Layer[] = ['frontend', 'backend', 'data', 'ai', 'infra', 'craft'];

/** Pack canvas size in user units. Only proportions matter: the viewBox follows the root. */
const SIZE = 1000;

/** Rough advance of one character of label text, in ems (proportional faces, mixed case). */
const CHAR_EM = 0.56;

/** Zoom framing: the focused circle fills this share of the stage's short side. */
export const FRAME = 0.94;

/**
 * Labels are wrapped twice, for a narrow stage (phones) and a wide one; the page
 * shows the variant that fits its stage (a container query on the stage).
 * Widths in CSS px; label sizes match the CSS (--fs per kind and stage).
 */
export const STAGES = {
  n: { width: 340, ind: 13.5, proj: 13, tech: 12.5 },
  w: { width: 600, ind: 15, proj: 14, tech: 14 },
} as const;
export type StageKey = keyof typeof STAGES;

export interface LabelSpec {
  lines: string[];
  /** Second, quieter line block (the role under a project name). */
  sub?: string[];
  /** Label centre, moved in from the circle centre when the label would run off the stage. */
  x?: number;
}
export type Labels = Record<StageKey, LabelSpec>;

interface Datum {
  kind: 'root' | 'industry' | 'project' | 'tech';
  id: string;
  industry?: string;
  project?: string;
  tech?: Tech;
  children?: Datum[];
}

export interface MapCircle {
  kind: 'industry' | 'project' | 'tech';
  id: string;
  industry: string;
  project?: string;
  tech?: string;
  layer?: Layer;
  x: number;
  y: number;
  r: number;
}

export interface MapIndustry extends MapCircle {
  kind: 'industry';
  projects: MapProject[];
  label: Labels;
}
export interface MapProject extends MapCircle {
  kind: 'project';
  techs: MapCircle[];
  label: Labels;
}

export interface MapLayout {
  /**
   * The top-level view as a circle in user units: centred on the bounding box of the
   * industries (tighter than the enclosing pack circle), radius half its longer side.
   */
  root: { x: number; y: number; r: number };
  industries: MapIndustry[];
  /** Tech leaf labels keyed by leaf id ("project:tech"). */
  techLabels: Map<string, Labels>;
}

/** Greedy word wrap to `max` characters per line; a single long word keeps its own line. */
function greedy(words: string[], max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    if (!line) line = w;
    else if (line.length + 1 + w.length <= max) line += ` ${w}`;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Balanced wrap: as few lines as a greedy wrap to `max` needs, then the narrowest
 * measure that still fits in that many lines, so no line is left with one short word.
 */
export function wrap(text: string, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const target = greedy(words, max).length;
  const longest = Math.max(...words.map((w) => w.length));
  let lines = greedy(words, max);
  for (let width = longest; width <= Math.max(max, longest); width++) {
    const tried = greedy(words, width);
    if (tried.length <= target) {
      lines = tried;
      break;
    }
  }
  // A one- to three-letter word never stands alone on a line ("A", "of", "and").
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.length <= 3 && i + 1 < lines.length) lines[i + 1] = `${line} ${lines[i + 1]}`;
    else if (line.length <= 3 && out.length) out[out.length - 1] += ` ${line}`;
    else out.push(line);
  }
  return out;
}

/** Characters that fit across a circle of `share` of the stage at a label size of `px`. */
function charsFor(share: number, stage: number, px: number, min: number, max: number): number {
  const width = share * FRAME * stage * 0.86;
  return Math.max(min, Math.min(max, Math.floor(width / (px * CHAR_EM))));
}

/** Both wraps of one label. */
function both(make: (st: (typeof STAGES)[StageKey]) => LabelSpec): Labels {
  return { n: make(STAGES.n), w: make(STAGES.w) };
}

/** Advance used to keep labels on the stage: a little wider than CHAR_EM, for bold faces. */
const EDGE_EM = 0.62;

/**
 * Keeps a label inside the view it is shown in (a circle framed at FRAME on a square
 * stage `st.width` px wide): a label on a small circle near the edge slides inwards.
 */
function inView(spec: LabelSpec, x: number, view: { x: number; r: number }, st: { width: number }, px: number): LabelSpec {
  const half = view.r / FRAME;
  const u = (2 * half) / st.width;
  const widest = Math.max(
    ...spec.lines.map((l) => l.length * EDGE_EM * px),
    ...(spec.sub ?? []).map((l) => l.length * EDGE_EM * px * 0.82),
  );
  const hw = (widest / 2 + 6) * u;
  const lo = view.x - half + hw;
  const hi = view.x + half - hw;
  const at = lo > hi ? view.x : Math.min(hi, Math.max(lo, x));
  return Math.abs(at - x) < 0.01 ? spec : { ...spec, x: round(at) };
}

export function layoutMap(data: Expertise, lang: Lang): MapLayout {
  const techById = new Map(data.techs.map((t) => [t.id, t]));

  const root: Datum = {
    kind: 'root',
    id: 'root',
    children: data.industries
      .map((ind) => ({
        kind: 'industry' as const,
        id: ind.id,
        industry: ind.id,
        children: data.projects
          .filter((p) => p.industry === ind.id)
          .map((p) => ({
            kind: 'project' as const,
            id: p.id,
            industry: ind.id,
            project: p.id,
            children: p.tech
              .map((id) => techById.get(id))
              .filter((t): t is Tech => Boolean(t))
              .map((t) => ({ kind: 'tech' as const, id: `${p.id}:${t.id}`, industry: ind.id, project: p.id, tech: t })),
          }))
          .filter((p) => p.children.length > 0),
      }))
      .filter((ind) => ind.children.length > 0),
  };

  const h = hierarchy<Datum>(root)
    .sum((d) => (d.kind === 'tech' ? 1 : 0))
    // Big industries and projects pack towards the middle; techs keep their order
    // (most important first, so they sit at the centre of their project).
    .sort((a, b) => (a.data.kind === 'tech' ? 0 : (b.value ?? 0) - (a.value ?? 0)));

  const packed = pack<Datum>()
    .size([SIZE, SIZE])
    .padding((d) => (d.depth === 0 ? 16 : d.depth === 1 ? 9 : 2.2))(h);

  const circle = (n: HierarchyCircularNode<Datum>) => ({
    x: round(n.x),
    y: round(n.y),
    r: round(n.r),
  });

  // The top-level view hugs the industries rather than the enclosing circle.
  const tops = packed.children ?? [];
  const x0 = Math.min(...tops.map((n) => n.x - n.r));
  const x1 = Math.max(...tops.map((n) => n.x + n.r));
  const y0 = Math.min(...tops.map((n) => n.y - n.r));
  const y1 = Math.max(...tops.map((n) => n.y + n.r));
  const rootR = Math.max(x1 - x0, y1 - y0) / 2;
  const rootView = { x: round((x0 + x1) / 2), y: round((y0 + y1) / 2), r: round(rootR) };

  const techLabels = new Map<string, Labels>();
  const industries: MapIndustry[] = (packed.children ?? []).map((ni) => {
    const indName = data.industries.find((i) => i.id === ni.data.id)!.name[lang];
    const indShare = ni.r / rootR;
    const projects: MapProject[] = (ni.children ?? []).map((np) => {
      const proj = data.projects.find((p) => p.id === np.data.id)!;
      const projShare = np.r / ni.r;
      const techs: MapCircle[] = (np.children ?? []).map((nt) => ({
        kind: 'tech' as const,
        id: nt.data.id,
        industry: ni.data.id,
        project: np.data.id,
        tech: nt.data.tech!.id,
        layer: nt.data.tech!.layer,
        ...circle(nt),
      }));
      // Tech names wrap to the leaf size they will have when their project is in focus.
      const leafShare = (np.children?.[0]?.r ?? np.r) / np.r;
      for (const nt of np.children ?? []) {
        techLabels.set(
          nt.data.id,
          both((st) =>
            inView({ lines: wrap(nt.data.tech!.name, charsFor(leafShare, st.width, st.tech, 7, 18)) }, nt.x, np, st, st.tech),
          ),
        );
      }
      return {
        kind: 'project' as const,
        id: np.data.id,
        industry: ni.data.id,
        ...circle(np),
        techs,
        label: both((st) => {
          const chars = charsFor(projShare, st.width, st.proj, 14, 26);
          return inView({ lines: wrap(proj.name[lang], chars), sub: wrap(proj.role[lang], Math.max(chars, 14)) }, np.x, ni, st, st.proj);
        }),
      };
    });
    return {
      kind: 'industry' as const,
      id: ni.data.id,
      industry: ni.data.id,
      ...circle(ni),
      projects,
      label: both((st) => inView({ lines: wrap(indName, charsFor(indShare, st.width, st.ind, 12, 22)) }, ni.x, rootView, st, st.ind)),
    };
  });

  return { root: rootView, industries, techLabels };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
