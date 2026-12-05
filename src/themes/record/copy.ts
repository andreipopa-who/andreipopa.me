import type { Lang } from '../../content/types';

/**
 * World labels of the record lens ("Two sides"). Only words of the world:
 * every fact on the page comes from Story. No colons in these strings, so
 * French needs no narrow no-break spaces.
 */
export interface RecordCopy {
  /** aria-label of the header section nav. */
  navLabel: string;
  /** aria-label of the pickguard tracklist (a nav to the liner notes). */
  tracklist: string;
  /** The word before the side letter: "Side" A. */
  side: string;
  /** Side titles: A is the engineer, B is the founder. */
  sides: { a: string; b: string };
  /** Secondary action in the first viewport, jumps to the liner notes. */
  startSideA: string;
  /** Marks the chapter that is still in progress. */
  nowPlaying: string;
  /** Judo, after the last track. */
  hiddenTrack: string;
  /** Heading of the hobbies list. */
  bonusTracks: string;
  /** Label before story.languages. */
  languages: string;
}

export const copy: Record<Lang, RecordCopy> = {
  en: {
    navLabel: 'Sections',
    tracklist: 'Tracklist',
    side: 'Side',
    sides: { a: 'The engineer', b: 'The founder' },
    startSideA: 'Start with side A',
    nowPlaying: 'Now playing',
    hiddenTrack: 'Hidden track',
    bonusTracks: 'Bonus tracks',
    languages: 'Languages',
  },
  ro: {
    navLabel: 'Secțiuni',
    tracklist: 'Lista pieselor',
    side: 'Fața',
    sides: { a: 'Inginerul', b: 'Fondatorul' },
    startSideA: 'Începe cu fața A',
    nowPlaying: 'Se aude acum',
    hiddenTrack: 'Piesă ascunsă',
    bonusTracks: 'Piese bonus',
    languages: 'Limbi vorbite',
  },
  fr: {
    navLabel: 'Sections',
    tracklist: 'Liste des titres',
    side: 'Face',
    sides: { a: 'L’ingénieur', b: 'Le fondateur' },
    startSideA: 'Commencer par la face A',
    nowPlaying: 'Sur la platine',
    hiddenTrack: 'Piste cachée',
    bonusTracks: 'Titres bonus',
    languages: 'Langues',
  },
};
