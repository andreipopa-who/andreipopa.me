/**
 * The story model. Every theme (lens) renders the same Story; only the
 * visual world changes. Facts here come from Andrei. Never add a fact, number, client name or claim that is not
 * in PRODUCT.md: non-public clients appear only as their approved
 * descriptions.
 */

export type Lang = 'en' | 'ro' | 'fr';

/** Plural forms keyed by Intl.PluralRules category; `{n}` is replaced by the count. */
export type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

export type ValueId = 'leadership' | 'empathy' | 'curiosity' | 'growth';

/** The belt rank each chapter maps to in the judo lens (also usable as a colour key by other lenses). */
export type Rank = 'white' | 'yellow' | 'orange' | 'green' | 'blue' | 'brown' | 'black';

export interface Chapter {
  id: string;
  /** Short display period, e.g. "2016" or "2023-2026". */
  period: string;
  title: string;
  /** One line, used on compact timelines (belt labels, route lists, tracklists, run labels). */
  short: string;
  /** Two or three sentences of story. */
  body: string;
  value: ValueId;
  rank: Rank;
  /** True for the chapter that is still in progress (now). */
  current?: boolean;
  /** Optional link inside `body`: `text` must be a literal substring of `body`. */
  link?: { text: string; href: string };
}

export interface Circle {
  id: 'founders' | 'people' | 'team';
  title: string;
  body: string;
}

export interface Value {
  id: ValueId;
  name: string;
  meaning: string;
  /** Optional second, more personal line. */
  aside?: string;
}

export interface Project {
  id: string;
  name: string;
  /** Honest status, e.g. "In pilot". */
  status: string;
  body: string;
  /** Only for public links. */
  href?: string;
}

export interface Work {
  /** Approved description; never a client name. */
  what: string;
  role: string;
}

export interface Hobby {
  id: 'judo' | 'snowboard' | 'climbing' | 'running' | 'spartan' | 'guitar';
  title: string;
  body: string;
}

export interface Story {
  lang: Lang;
  meta: { title: string; description: string };
  name: string;
  role: string;
  place: string;
  why: string;
  /** The closing part of `why` that a lens may set in an accent colour; must be a literal substring at its end. */
  whyAccent: string;
  /** Who the site speaks to, one paragraph under the why line. */
  lede: string;
  /** The approved Pascal-to-VR line. */
  pascalLine: string;
  /** "Still a green belt. Still showing up." and its follow-up. */
  greenBelt: { title: string; body: string };
  nav: {
    story: string;
    people: string;
    values: string;
    projects: string;
    map: string;
    off: string;
    contact: string;
  };
  sections: {
    story: string;
    people: string;
    peopleIntro: string;
    values: string;
    now: string;
    projects: string;
    work: string;
    workIntro: string;
    off: string;
    contact: string;
    contactIntro: string;
  };
  chapters: Chapter[];
  now: { title: string; body: string; points: string[] };
  circles: Circle[];
  values: Value[];
  projects: Project[];
  work: Work[];
  hobbies: Hobby[];
  languages: string;
  contact: {
    book: string;
    bookHref: string;
    email: string;
    emailLabel: string;
    github: string;
    githubLabel: string;
    /** Render the LinkedIn link only when set. */
    linkedin?: string;
    linkedinLabel: string;
  };
  /** UI copy for the expertise map (data lives in expertise.ts). Plural forms follow Intl.PluralRules. */
  map: {
    title: string;
    intro: string;
    explore: string;
    exitFull: string;
    all: string;
    back: string;
    techIndex: string;
    search: string;
    clear: string;
    since: string;
    projects: Plural;
    industries: Plural;
    role: string;
    built: string;
    stack: string;
    hint: string;
    noResults: string;
  };
  lensSwitch: { label: string; current: string };
  /** How each lens is named in the switcher: "See my story as: a belt · a climbing wall · …". */
  lenses: { belt: string; topo: string; program: string; record: string; mountain: string };
  a11y: { skip: string };
  langSwitch: { label: string };
  footer: string;
  /** French copy must be reviewed by a native speaker before launch. */
  reviewed: boolean;
}
