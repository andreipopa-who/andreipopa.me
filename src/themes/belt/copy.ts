/**
 * World labels for the belt lens: everything visible that is not in Story.
 * These name the judo world (belt colours, "Not yet") and never state a fact
 * beyond Story / PRODUCT.md. French uses a narrow no-break space (U+202F)
 * before : ; ? ! (none needed so far).
 */
import type { Lang, Rank } from '../../content/types';

export interface BeltCopy {
  /** Belt colour on its own, as written on the belt ("Orange · 2017-2019"). */
  rank: Record<Rank, string>;
  /** A rank that is still being worn: "2020 onward". */
  onward: (year: string) => string;
  /** The dashed belt after the knot: blue, brown and black. */
  notYet: string;
  /** Marks the chapter that is still in progress. */
  now: string;
  /** Accessible name of the belt that crosses the first viewport. */
  beltLabel: string;
  /** Accessible name of the header navigation. */
  sections: string;
  languages: string;
}

export const copy: Record<Lang, BeltCopy> = {
  en: {
    rank: {
      white: 'White',
      yellow: 'Yellow',
      orange: 'Orange',
      green: 'Green',
      blue: 'Blue',
      brown: 'Brown',
      black: 'Black',
    },
    onward: (year) => `${year} onward`,
    notYet: 'Not yet',
    now: 'Now',
    beltLabel: 'The story, belt by belt',
    sections: 'Sections',
    languages: 'Languages',
  },
  ro: {
    rank: {
      white: 'Albă',
      yellow: 'Galbenă',
      orange: 'Portocalie',
      green: 'Verde',
      blue: 'Albastră',
      brown: 'Maro',
      black: 'Neagră',
    },
    onward: (year) => `din ${year}`,
    notYet: 'Încă nu',
    now: 'Acum',
    beltLabel: 'Povestea, centură cu centură',
    sections: 'Secțiuni',
    languages: 'Limbi',
  },
  fr: {
    rank: {
      white: 'Blanche',
      yellow: 'Jaune',
      orange: 'Orange',
      green: 'Verte',
      blue: 'Bleue',
      brown: 'Marron',
      black: 'Noire',
    },
    onward: (year) => `depuis ${year}`,
    notYet: 'Pas encore',
    now: 'Maintenant',
    beltLabel: 'L’histoire, ceinture après ceinture',
    sections: 'Sections',
    languages: 'Langues',
  },
};
