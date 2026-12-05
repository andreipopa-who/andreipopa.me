/**
 * The expertise map: ten years of work as industries → projects → stack.
 * Built from git evidence and Andrei's own timeline. Public-safety rules:
 * - Only UAB, Fiansystem, Kopplr, Snyk, public open-source projects and Andrei's own products are named.
 *   Every other client is an anonymous description by industry, never a name,
 *   codename, repo name or product name that identifies the client.
 * - No dates per project (projects are grouped by industry, not placed on a
 *   timeline). A technology may carry the year Andrei first used it.
 * - No commit counts, money, client sizes or results that were not given.
 */
import type { Lang } from './types';

export type L10n = Record<Lang, string>;

/** Where a technology sits in a stack, from the screen down to the metal. */
export type Layer = 'frontend' | 'backend' | 'data' | 'ai' | 'infra' | 'craft';

export interface Tech {
  id: string;
  /** Display name, same in every language (e.g. "GraphQL", "Laravel"). */
  name: string;
  layer: Layer;
  /** First year Andrei used it, from his timeline or the first project in git. */
  since: number;
}

export interface Industry {
  id: string;
  name: L10n;
  /** One line on what the work in this industry was about. */
  blurb: L10n;
}

export type ProjectKind = 'client' | 'employer' | 'own' | 'education' | 'volunteer';

export interface ExpertiseProject {
  id: string;
  industry: string;
  kind: ProjectKind;
  /** Public name (own products, UAB, Fiansystem, Kopplr, Snyk) or an anonymous description. */
  name: L10n;
  /** True only when `name` is a real, publicly nameable name. */
  named: boolean;
  role: L10n;
  /** Two to four concrete engineering contributions, plain and specific. */
  built: Record<Lang, string[]>;
  /** Tech ids, most important first. */
  tech: string[];
}

export interface Expertise {
  layers: Record<Layer, L10n>;
  techs: Tech[];
  industries: Industry[];
  projects: ExpertiseProject[];
}
