/**
 * Topo lens: every visible string that is not in Story (guidebook labels,
 * grades, the "problem" note). States no fact beyond Story / PRODUCT.md.
 * French uses a narrow no-break space (U+202F) before : ; ? ! and inside « ».
 */
import type { Lang } from '../../content/types';

export interface TopoCopy {
  /** aria-label of the header section nav. */
  navLabel: string;
  /** Route list title, count interpolated: "Seven problems, one wall". */
  wallTitle: (n: number) => string;
  /** aria-label of the route list in the first viewport. */
  wallLabel: string;
  /** aria-label of the drawn boulder. */
  topoLabel: (n: number) => string;
  problemTitle: string;
  problemBody: string;
  /** Metaphor grades, climbing steadily from V0. */
  grade: (step: number) => string;
  /** Grade of the chapter still in progress. */
  project: string;
  /** Visually hidden prefix read before a grade. */
  gradeLabel: string;
  /** Marks the current chapter as now. */
  stillWorked: string;
  legendLabel: string;
  legendStart: string;
  legendTop: string;
  readRoutes: string;
  /** aria-label of the approach trail in the contact box. */
  approachLabel: string;
}

const NBSP_NARROW = ' ';

const enWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
// "problemă" is feminine in Romanian: o problemă, două probleme.
const roWords = ['Zero', 'O', 'Două', 'Trei', 'Patru', 'Cinci', 'Șase', 'Șapte', 'Opt', 'Nouă', 'Zece', 'Unsprezece', 'Douăsprezece'];
const frWords = ['Zéro', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'];

const word = (words: string[], n: number) => words[n] ?? String(n);

export const copy: Record<Lang, TopoCopy> = {
  en: {
    navLabel: 'Sections',
    wallTitle: (n) => `${word(enWords, n)} ${n === 1 ? 'problem' : 'problems'}, one wall`,
    wallLabel: 'Routes on this wall',
    topoLabel: (n) =>
      `Topo drawing of one boulder with ${n} routes, one for each chapter of the story, from the easiest on the left to the one still being worked at the top.`,
    problemTitle: 'Every boulder is a “problem”',
    problemBody:
      'That is what climbers call a route on a boulder. It is also where I start: with the problem of the person who does the work, not with the technology.',
    grade: (step) => `V${step}`,
    project: 'Project',
    gradeLabel: 'Grade',
    stillWorked: 'Still being worked',
    legendLabel: 'Key',
    legendStart: 'Start',
    legendTop: 'Top out',
    readRoutes: 'Read every route',
    approachLabel: 'Ways to get in touch',
  },
  ro: {
    navLabel: 'Secțiuni',
    wallTitle: (n) => {
      if (n === 1) return 'O problemă, un singur perete';
      const count = n <= 12 ? word(roWords, n) : n >= 20 ? `${n} de` : String(n);
      return `${count} probleme, un singur perete`;
    },
    wallLabel: 'Traseele de pe acest perete',
    topoLabel: (n) =>
      `Schiță topo a unui bloc cu ${n} ${n >= 20 ? 'de ' : ''}trasee, câte unul pentru fiecare capitol al poveștii, de la cel mai ușor, în stânga, până la cel încă în lucru, în vârf.`,
    problemTitle: 'Fiecare bloc e o „problemă”',
    problemBody:
      'Așa numesc cățărătorii un traseu pe bloc. Tot de acolo pornesc și eu: de la problema omului care face munca, nu de la tehnologie.',
    grade: (step) => `V${step}`,
    project: 'Proiect',
    gradeLabel: 'Grad',
    stillWorked: 'Încă în lucru',
    legendLabel: 'Legendă',
    legendStart: 'Start',
    legendTop: 'Ieșire',
    readRoutes: 'Citește fiecare traseu',
    approachLabel: 'Cum ajungi la mine',
  },
  fr: {
    navLabel: 'Sections',
    wallTitle: (n) => `${word(frWords, n)} ${n === 1 ? 'problème' : 'problèmes'}, un seul mur`,
    wallLabel: 'Les passages de ce mur',
    topoLabel: (n) =>
      `Topo dessiné${NBSP_NARROW}: un bloc avec ${n} passages, un par chapitre de l’histoire, du plus facile à gauche jusqu’à celui encore en travail, au sommet.`,
    problemTitle: `Chaque bloc est un «${NBSP_NARROW}problème${NBSP_NARROW}»`,
    problemBody: `C’est ainsi que les grimpeurs appellent un passage de bloc. C’est aussi par là que je commence${NBSP_NARROW}: par le problème de la personne qui fait le travail, pas par la technologie.`,
    grade: (step) => `V${step}`,
    project: 'Projet',
    gradeLabel: 'Cotation',
    stillWorked: 'Toujours en travail',
    legendLabel: 'Légende',
    legendStart: 'Départ',
    legendTop: 'Sortie',
    readRoutes: 'Lire chaque passage',
    approachLabel: 'Pour me joindre',
  },
};
