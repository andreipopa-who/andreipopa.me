/**
 * Expertise map behaviour. One controller per map section, created on
 * `astro:page-load` and torn down on `astro:before-swap`; no state survives a
 * page change. All listeners are delegated on the section (plus one keydown and
 * the fullscreen events on the document), removed through one AbortController.
 *
 * Zoom tweens only the SVG viewBox and one custom property (--u, user units per
 * CSS pixel, which keeps labels at a constant on-screen size): no layout reads
 * happen during the tween; the stage size comes from a ResizeObserver.
 */

type Level = 'root' | 'industry' | 'project';
interface View {
  x: number;
  y: number;
  w: number;
}
interface Circle {
  x: number;
  y: number;
  r: number;
}
interface State {
  level: Level;
  industry: string | null;
  project: string | null;
  tech: string | null;
}

const DURATION = 720;
const DURATION_LONG = 920;

/** The site's shared easing, cubic-bezier(0.16, 1, 0.3, 1), solved for x → y. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-5) break;
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    t = Math.min(1, Math.max(0, t));
    return sy(t);
  };
}
const ease = bezier(0.16, 1, 0.3, 1);

/**
 * Path between two square views. When one contains the other (always, here: the
 * map only zooms between a node and its ancestors or children), there is one point
 * that stays put on screen; zooming around it, with the width interpolated
 * geometrically, reads as moving straight in or out, with no sideways drift.
 */
function zoomPath(a: View, b: View): (t: number) => View {
  const ratio = b.w / a.w;
  const linear = (t: number): View => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    w: a.w * Math.pow(ratio, t),
  });
  if (Math.abs(ratio - 1) < 1e-6) return linear;
  const px = (b.x * a.w - a.x * b.w) / (a.w - b.w);
  const py = (b.y * a.w - a.y * b.w) / (a.w - b.w);
  const sx = (px - a.x) / a.w;
  const sy = (py - a.y) / a.w;
  if (sx < -0.25 || sx > 1.25 || sy < -0.25 || sy > 1.25) return linear;
  return (t) => {
    const w = a.w * Math.pow(ratio, t);
    return { x: px - sx * w, y: py - sy * w, w };
  };
}

const keyOf = (s: Pick<State, 'level' | 'industry' | 'project'>) =>
  s.level === 'project' ? `p:${s.project}` : s.level === 'industry' ? `i:${s.industry}` : 'root';

function mount(root: HTMLElement): () => void {
  root.dataset.xmapReady = '';
  const ac = new AbortController();
  const signal = ac.signal;

  const svg = root.querySelector<SVGSVGElement>('.xm-svg');
  const crumbs = root.querySelector<HTMLOListElement>('[data-xm-crumbs]');
  if (!svg || !crumbs) return () => ac.abort();
  const outBtn = root.querySelector<HTMLButtonElement>('[data-xm-act="out"]');
  const fullBtn = root.querySelector<HTMLButtonElement>('[data-xm-act="full"]');
  const fullLabel = root.querySelector<HTMLElement>('[data-xm-full-label]');
  const status = root.querySelector<HTMLElement>('[data-xm-status]');
  const statusLine = root.querySelector<HTMLElement>('[data-xm-line]');
  const live = root.querySelector<HTMLElement>('[data-xm-live]');
  const input = root.querySelector<HTMLInputElement>('.xm-search__input');
  const clearQ = root.querySelector<HTMLButtonElement>('[data-xm-act="clear-q"]');
  const none = root.querySelector<HTMLElement>('[data-xm-none]');
  const allLabel = crumbs.textContent?.trim() ?? '';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Geometry, read once from the static SVG.
  const frame = Number(svg.dataset.frame) || 0.94;
  const [rx, ry, rr] = (svg.dataset.root ?? '0 0 500').split(' ').map(Number);
  const circles = new Map<string, Circle>([['root', { x: rx, y: ry, r: rr }]]);
  const parentOf = new Map<string, string>();
  svg.querySelectorAll<SVGCircleElement>('circle[data-kind="industry"], circle[data-kind="project"]').forEach((c) => {
    const kind = c.dataset.kind === 'industry' ? 'i' : 'p';
    const key = `${kind}:${c.dataset.id}`;
    circles.set(key, { x: c.cx.baseVal.value, y: c.cy.baseVal.value, r: c.r.baseVal.value });
    if (kind === 'p') parentOf.set(c.dataset.id ?? '', c.dataset.industry ?? '');
  });
  const names = new Map<string, string>();
  root.querySelectorAll<HTMLElement>('.xm-ind[data-id]').forEach((el) => names.set(`i:${el.dataset.id}`, el.dataset.name ?? ''));
  root.querySelectorAll<HTMLElement>('.xm-proj[data-id]').forEach((el) => names.set(`p:${el.dataset.id}`, el.dataset.name ?? ''));

  const viewFor = (key: string): View => {
    const c = circles.get(key) ?? circles.get('root')!;
    const w = (2 * c.r) / frame;
    return { x: c.x - w / 2, y: c.y - w / 2, w };
  };

  const state: State = { level: 'root', industry: null, project: null, tech: null };
  let view = viewFor('root');
  let stage = { w: svg.clientWidth || 1, h: svg.clientHeight || 1 };
  let raf = 0;

  const paint = (v: View) => {
    svg.setAttribute('viewBox', `${v.x.toFixed(3)} ${v.y.toFixed(3)} ${v.w.toFixed(3)} ${v.w.toFixed(3)}`);
    svg.style.setProperty('--u', (v.w / Math.max(1, Math.min(stage.w, stage.h))).toFixed(5));
  };

  const ro = new ResizeObserver(([entry]) => {
    const box = entry.contentRect;
    stage = { w: box.width || 1, h: box.height || 1 };
    if (!raf) paint(view);
  });
  ro.observe(svg);

  const tween = (to: View, duration: number) => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (reduced.matches || duration <= 0) {
      view = to;
      paint(view);
      return;
    }
    const path = zoomPath(view, to);
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      view = path(ease(t));
      paint(view);
      raf = t < 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };

  // ----- state → DOM -----
  const setFocus = (selector: string, id: string | null) => {
    root.querySelectorAll(`${selector}.is-focus`).forEach((el) => el.classList.remove('is-focus'));
    if (id) root.querySelectorAll(`${selector}[data-id="${CSS.escape(id)}"]`).forEach((el) => el.classList.add('is-focus'));
  };

  const renderCrumbs = () => {
    const trail: { key: string; label: string }[] = [{ key: 'root', label: allLabel }];
    if (state.industry) trail.push({ key: `i:${state.industry}`, label: names.get(`i:${state.industry}`) ?? '' });
    if (state.project) trail.push({ key: `p:${state.project}`, label: names.get(`p:${state.project}`) ?? '' });
    crumbs.replaceChildren(
      ...trail.map((c, i) => {
        const li = document.createElement('li');
        const last = i === trail.length - 1;
        const el = document.createElement(last ? 'span' : 'button');
        el.className = 'xm-crumb';
        el.textContent = c.label;
        if (last) el.setAttribute('aria-current', 'location');
        else {
          (el as HTMLButtonElement).type = 'button';
          el.dataset.xmGo = c.key;
        }
        el.title = c.label;
        li.append(el);
        return li;
      }),
    );
  };

  const go = (key: string, opts: { focus?: boolean } = {}) => {
    let next: State;
    if (key === 'root') next = { ...state, level: 'root', industry: null, project: null };
    else if (key.startsWith('i:')) next = { ...state, level: 'industry', industry: key.slice(2), project: null };
    else {
      const project = key.slice(2);
      next = { ...state, level: 'project', industry: parentOf.get(project) ?? null, project };
    }
    if (!circles.has(keyOf(next))) return;
    const depth = (l: Level) => (l === 'root' ? 0 : l === 'industry' ? 1 : 2);
    const jump = Math.abs(depth(next.level) - depth(state.level)) + (next.industry !== state.industry && state.industry && next.industry ? 2 : 0);
    const changed = keyOf(next) !== keyOf(state);
    Object.assign(state, next);

    root.dataset.level = state.level;
    setFocus('.xm-g--ind', state.industry);
    setFocus('.xm-g--proj', state.project);
    setFocus('.xm-ind', state.industry);
    setFocus('.xm-proj', state.project);
    root.querySelectorAll('.xm-lg.is-on').forEach((g) => g.classList.remove('is-on'));
    root.querySelector(`.xm-lg[data-for="${CSS.escape(keyOf(state))}"]`)?.classList.add('is-on');
    renderCrumbs();
    outBtn?.setAttribute('aria-disabled', String(state.level === 'root'));

    if (changed) tween(viewFor(keyOf(state)), jump > 1 ? DURATION_LONG : DURATION);

    if (opts.focus) {
      const target =
        state.level === 'project'
          ? root.querySelector<HTMLElement>('.xm-proj.is-focus .xm-proj__name')
          : state.level === 'industry'
            ? root.querySelector<HTMLElement>('.xm-ind.is-focus .xm-ind__name')
            : root.querySelector<HTMLElement>('.xm-hint');
      target?.focus({ preventScroll: true });
      if (target) {
        const r = target.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) target.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
      }
    }
  };

  const zoomOut = (opts: { focus?: boolean } = {}) => {
    if (state.level === 'project' && state.industry) go(`i:${state.industry}`, opts);
    else if (state.level === 'industry') go('root', opts);
  };

  // ----- technology selection -----
  const select = (tech: string | null) => {
    state.tech = tech && tech !== state.tech ? tech : null;
    root.querySelectorAll('.is-hit').forEach((el) => el.classList.remove('is-hit'));
    root.querySelectorAll('.xm-chip[aria-pressed="true"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    root.toggleAttribute('data-sel', Boolean(state.tech));
    if (!state.tech) {
      if (status) status.hidden = true;
      if (live) live.textContent = '';
      return;
    }
    const t = CSS.escape(state.tech);
    const projects = new Set<string>();
    const industries = new Set<string>();
    svg.querySelectorAll<SVGElement>(`.xm-c--tech[data-tech="${t}"]`).forEach((leaf) => {
      leaf.classList.add('is-hit');
      projects.add(leaf.dataset.project ?? '');
      industries.add(leaf.dataset.industry ?? '');
    });
    svg.querySelectorAll(`.xm-t--tech[data-tech="${t}"]`).forEach((el) => el.classList.add('is-hit'));
    const mark = (selector: string, ids: Set<string>) =>
      root.querySelectorAll<HTMLElement | SVGElement>(selector).forEach((el) => {
        if (ids.has(el.dataset.id ?? '')) el.classList.add('is-hit');
      });
    mark('.xm-g--proj, .xm-t--proj, .xm-picks--proj .xm-pick', projects);
    mark('.xm-g--ind, .xm-t--ind, .xm-rootview .xm-pick', industries);
    root.querySelectorAll(`.xm-chip[data-tech="${t}"]`).forEach((b) => b.setAttribute('aria-pressed', 'true'));
    const text = root.querySelector<HTMLElement>(`.xm-index .xm-chip[data-tech="${t}"]`)?.dataset.line ?? '';
    if (statusLine) statusLine.textContent = text;
    if (status) status.hidden = false;
    if (live) live.textContent = text;
  };

  // ----- search -----
  const norm = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim();
  const groups = [...root.querySelectorAll<HTMLElement>('.xm-index .xm-group')].map((el) => ({
    el,
    items: [...el.querySelectorAll<HTMLLIElement>('li[data-q]')],
  }));
  const filter = () => {
    const q = norm(input?.value ?? '');
    let any = false;
    for (const g of groups) {
      let has = false;
      for (const li of g.items) {
        const show = !q || (li.dataset.q ?? '').includes(q);
        li.hidden = !show;
        has ||= show;
      }
      g.el.hidden = !has;
      any ||= has;
    }
    if (none) none.hidden = any;
    if (clearQ) clearQ.hidden = !q;
  };
  const clearSearch = () => {
    if (!input) return;
    input.value = '';
    filter();
    input.focus();
  };

  // ----- full screen -----
  let fallback = false;
  type FsDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
  type FsEl = HTMLElement & { webkitRequestFullscreen?: () => void };
  const doc = document as FsDoc;
  const fsElement = () => doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
  const isFull = () => fallback || fsElement() === root;
  const syncFull = () => {
    const on = isFull();
    root.toggleAttribute('data-full', on);
    document.documentElement.classList.toggle('xm-lock', fallback);
    if (fullLabel && fullBtn) {
      fullLabel.textContent = (on ? fullBtn.dataset.exit : fullBtn.dataset.explore) ?? '';
      fullBtn.title = fullLabel.textContent;
    }
  };
  const enterFull = () => {
    const el = root as FsEl;
    const useFallback = () => {
      fallback = true;
      syncFull();
    };
    if (document.fullscreenEnabled && el.requestFullscreen) el.requestFullscreen().catch(useFallback);
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else useFallback();
  };
  const exitFull = () => {
    if (fallback) {
      fallback = false;
      syncFull();
    } else if (fsElement() === root) {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else doc.webkitExitFullscreen?.();
    }
    fullBtn?.focus({ preventScroll: true });
  };
  document.addEventListener('fullscreenchange', syncFull, { signal });
  document.addEventListener('webkitfullscreenchange', syncFull, { signal });

  // ----- events, delegated on the section -----
  root.addEventListener(
    'click',
    (e) => {
      const target = e.target as Element;
      const btn = target.closest<HTMLElement>('[data-xm-go], [data-xm-act], .xm-chip');
      if (btn && root.contains(btn)) {
        // Keyboard and screen-reader activations (detail 0) move focus with the view.
        const focus = (e as MouseEvent).detail === 0 || !btn.closest('.xm-viewer');
        if (btn.dataset.xmGo) go(btn.dataset.xmGo, { focus });
        else if (btn.classList.contains('xm-chip')) select(btn.dataset.tech ?? null);
        else if (btn.dataset.xmAct === 'out') zoomOut();
        else if (btn.dataset.xmAct === 'full') (isFull() ? exitFull : enterFull)();
        else if (btn.dataset.xmAct === 'unselect') select(null);
        else if (btn.dataset.xmAct === 'clear-q') clearSearch();
        return;
      }
      if (!svg.contains(target)) return;
      onMapClick(target);
    },
    { signal },
  );

  const onMapClick = (target: Element) => {
    const c = target.closest<SVGCircleElement>('circle[data-kind]');
    const kind = c?.dataset.kind;
    const industry = c?.dataset.industry ?? null;
    if (state.level === 'root') {
      if (industry) go(`i:${industry}`);
      return;
    }
    if (state.level === 'industry') {
      if (!c || industry !== state.industry) return zoomOut();
      if (kind === 'project') go(`p:${c.dataset.id}`);
      else if (kind === 'tech') go(`p:${c.dataset.project}`);
      return;
    }
    // project in focus
    const project = kind === 'project' ? c?.dataset.id : c?.dataset.project;
    if (!c || project !== state.project) return zoomOut();
    if (kind === 'tech') select(c.dataset.tech ?? null);
  };

  input?.addEventListener('input', filter, { signal });
  input?.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const first = root.querySelector<HTMLButtonElement>('.xm-index li[data-q]:not([hidden]) .xm-chip');
        if (first && input.value.trim()) select(first.dataset.tech ?? null);
      } else if (e.key === 'Escape' && input.value) {
        e.preventDefault();
        e.stopPropagation();
        clearSearch();
      }
    },
    { signal },
  );

  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      // Esc leaves full screen first. Browsers usually take that key themselves for
      // native full screen; when one passes it on, it does the same thing here.
      if (isFull()) {
        e.preventDefault();
        exitFull();
        return;
      }
      const inside = root.contains(document.activeElement) || root.matches(':hover');
      if (!inside || state.level === 'root') return;
      e.preventDefault();
      // Move focus only when the element holding it is about to be hidden with its view.
      zoomOut({ focus: Boolean(document.activeElement?.closest('.xm-panel, .xm-crumbs')) });
    },
    { signal },
  );

  paint(view);

  return () => {
    ac.abort();
    ro.disconnect();
    if (raf) cancelAnimationFrame(raf);
    if (fallback) document.documentElement.classList.remove('xm-lock');
    if (fsElement() === root) document.exitFullscreen?.().catch(() => {});
  };
}

export function boot() {
  let teardown: Array<() => void> = [];
  const init = () => {
    document.querySelectorAll<HTMLElement>('[data-xmap]:not([data-xmap-ready])').forEach((el) => teardown.push(mount(el)));
  };
  const destroy = () => {
    teardown.forEach((fn) => fn());
    teardown = [];
  };
  document.addEventListener('astro:page-load', init);
  document.addEventListener('astro:before-swap', destroy);
  init();
}
