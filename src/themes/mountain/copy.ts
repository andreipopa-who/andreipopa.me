/**
 * World labels for the piste-map lens. Everything here is wayfinding
 * vocabulary (grades, legend, lift, summit); no fact beyond Story/PRODUCT.md.
 * French: narrow no-break space (U+202F) before : ; ? ! when used.
 */
import type { Lang } from '../../content/types';
import type { Grade } from './geometry';

export interface MountainCopy {
  /** aria-label of the header section nav. */
  navLabel: string;
  /** Secondary hero action, jumps to the story. */
  ride: string;
  /** Accessible name of the map figure. */
  mapLabel: string;
  legendTitle: string;
  legendBody: string;
  /** Short names in the legend key. */
  key: Record<'green' | 'blue' | 'red' | 'black' | 'lift', string>;
  /** Grade line on a run card and in hidden map text. */
  grade: Record<Grade, string>;
  /** Prefix for lift labels on the map: "Lift · 2019". */
  lift: string;
  summit: string;
  /** The three circles idea, labelled at the summit. */
  summitLine: string;
  here: string;
  languages: string;
  /** Printed on the stub of the contact ticket (decorative). */
  pass: string;
}

export const copy: Record<Lang, MountainCopy> = {
  en: {
    navLabel: 'Sections',
    ride: 'Ride the story',
    mapLabel: 'The story as a piste map',
    legendTitle: 'How to read this map',
    legendBody: 'Every run is a chapter. Every lift is a moment I chose to go back up and start a harder line.',
    key: { green: 'Beginner', blue: 'Easy', red: 'Intermediate', black: 'Difficult', lift: 'Lift' },
    grade: {
      green: 'Green run · beginner',
      blue: 'Blue run · easy',
      red: 'Red run · intermediate',
      redblack: 'Red run, steepening to black',
      black: 'Black run · difficult',
      lift: 'Lift',
    },
    lift: 'Lift',
    summit: 'Summit',
    summitLine: 'the people around',
    here: 'You are here',
    languages: 'Languages',
    pass: 'Lift pass',
  },
  ro: {
    navLabel: 'Secțiuni',
    ride: 'Pornește pe pârtie',
    mapLabel: 'Povestea ca hartă a pârtiilor',
    legendTitle: 'Cum se citește harta',
    legendBody:
      'Fiecare pârtie e un capitol. Fiecare telescaun e un moment în care am ales să urc din nou și să încep o linie mai grea.',
    key: { green: 'Începători', blue: 'Ușor', red: 'Mediu', black: 'Dificil', lift: 'Telescaun' },
    grade: {
      green: 'Pârtie verde · începători',
      blue: 'Pârtie albastră · ușoară',
      red: 'Pârtie roșie · medie',
      redblack: 'Pârtie roșie care devine neagră',
      black: 'Pârtie neagră · dificilă',
      lift: 'Telescaun',
    },
    lift: 'Telescaun',
    summit: 'Vârful',
    summitLine: 'oamenii din jur',
    here: 'Ești aici',
    languages: 'Limbi',
    pass: 'Skipass',
  },
  fr: {
    navLabel: 'Sections',
    ride: 'Suivre la piste',
    mapLabel: 'L’histoire en plan des pistes',
    legendTitle: 'Comment lire ce plan',
    legendBody:
      'Chaque piste est un chapitre. Chaque remontée est un moment où j’ai choisi de remonter pour attaquer une ligne plus difficile.',
    key: { green: 'Débutant', blue: 'Facile', red: 'Intermédiaire', black: 'Difficile', lift: 'Remontée' },
    grade: {
      green: 'Piste verte · débutant',
      blue: 'Piste bleue · facile',
      red: 'Piste rouge · intermédiaire',
      redblack: 'Piste rouge qui devient noire',
      black: 'Piste noire · difficile',
      lift: 'Remontée',
    },
    lift: 'Remontée',
    summit: 'Sommet',
    summitLine: 'les gens autour',
    here: 'Vous êtes ici',
    languages: 'Langues',
    pass: 'Forfait',
  },
};
