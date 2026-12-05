/**
 * World labels for the Program lens ("From Pascal to VR"): window titles,
 * F-key names, column headers. No story facts live here; everything the
 * visitor learns about Andrei comes from `Story`.
 */
import type { Lang } from '../../content/types';

export interface ProgramCopy {
  /** Window titles, as 8.3 DOS file names or IDE window names. */
  files: {
    source: string;
    output: string;
    run: string;
    story: string;
    people: string;
    values: string;
    now: string;
    projects: string;
    map: string;
    off: string;
    contact: string;
  };
  /** Extension added to the Homeport project name for the VR window title. */
  vrExt: string;
  /** Accessible name of the source-code window. */
  sourceLabel: string;
  /** Mobile pull-down menu button. */
  menu: string;
  /** Accessible name of the menu-bar navigation. */
  navLabel: string;
  /** Accessible name of the F-key bar. */
  keysLabel: string;
  /** Key caps shown in the status bar and on the book button. */
  keys: { story: string; people: string; values: string; projects: string; map: string; off: string; contact: string; book: string };
  /** Marker on the chapter that is still running. */
  now: string;
  /** Directory-listing column headers. */
  colName: string;
  colStatus: string;
  colRole: string;
  /** Label in front of `story.languages`. */
  languages: string;
}

const keys = { story: 'F1', people: 'F2', values: 'F3', projects: 'F4', map: 'F5', off: 'F6', contact: 'F7', book: 'F9' };

export const copy: Record<Lang, ProgramCopy> = {
  en: {
    files: {
      source: 'ANDREI.PAS',
      output: 'OUTPUT',
      run: 'RUN',
      story: 'STORY.LOG',
      people: 'PEOPLE.TXT',
      values: 'VALUES.PAS',
      now: 'NOW.TXT',
      projects: 'PROJECTS.DIR',
      map: 'EXPERTISE.MAP',
      off: 'OFFCLOCK.TXT',
      contact: 'CONTACT.BAT',
    },
    vrExt: '.VR',
    sourceLabel: 'The story as a Pascal program',
    menu: 'Menu',
    navLabel: 'Sections',
    keysLabel: 'Jump to a window',
    keys,
    now: 'now',
    colName: 'Name',
    colStatus: 'Status',
    colRole: 'Role',
    languages: 'Languages',
  },
  ro: {
    files: {
      source: 'ANDREI.PAS',
      output: 'REZULTAT',
      run: 'RULARE',
      story: 'POVESTE.LOG',
      people: 'OAMENI.TXT',
      values: 'VALORI.PAS',
      now: 'ACUM.TXT',
      projects: 'PROIECTE.DIR',
      map: 'EXPERTIZA.MAP',
      off: 'LIBER.TXT',
      contact: 'CONTACT.BAT',
    },
    vrExt: '.VR',
    sourceLabel: 'Povestea ca program Pascal',
    menu: 'Meniu',
    navLabel: 'Secțiuni',
    keysLabel: 'Sari la o fereastră',
    keys,
    now: 'acum',
    colName: 'Nume',
    colStatus: 'Stare',
    colRole: 'Rol',
    languages: 'Limbi',
  },
  fr: {
    files: {
      source: 'ANDREI.PAS',
      output: 'SORTIE',
      run: 'EXÉCUTER',
      story: 'HISTOIRE.LOG',
      people: 'GENS.TXT',
      values: 'VALEURS.PAS',
      now: 'ACTUEL.TXT',
      projects: 'PROJETS.DIR',
      map: 'EXPERTISE.MAP',
      off: 'LOISIRS.TXT',
      contact: 'CONTACT.BAT',
    },
    vrExt: '.VR',
    sourceLabel: 'L’histoire en programme Pascal',
    menu: 'Menu',
    navLabel: 'Sections',
    keysLabel: 'Aller à une fenêtre',
    keys,
    now: 'maintenant',
    colName: 'Nom',
    colStatus: 'Statut',
    colRole: 'Rôle',
    languages: 'Langues',
  },
};

/** Chapter id → Pascal procedure name ("allin" → "AllIn", "squad4" → "Squad4"). */
const special: Record<string, string> = { allin: 'AllIn' };
export function ident(id: string): string {
  return special[id] ?? id.replace(/(^|[-_])([a-z])/g, (_m, _sep, c: string) => c.toUpperCase());
}
