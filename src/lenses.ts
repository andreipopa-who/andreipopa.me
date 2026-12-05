import type { Lang } from './content/types';

export const LANGS: Lang[] = ['en', 'ro', 'fr'];

/** The five ways to see the same story. `belt` is the default and the brand identity. */
export const LENSES = ['belt', 'topo', 'program', 'record', 'mountain'] as const;
export type LensId = (typeof LENSES)[number];
export const DEFAULT_LENS: LensId = 'belt';

/** `/`, `/topo/`, `/ro/`, `/ro/topo/`, `/fr/mountain/` … */
export function lensPath(lang: Lang, lens: LensId): string {
  const base = lang === 'en' ? '/' : `/${lang}/`;
  return lens === DEFAULT_LENS ? base : `${base}${lens}/`;
}
