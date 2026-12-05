/** Groups Story chapters into belt ranks for the belt lens. */
import type { Chapter, Rank } from '../../content/types';

export const RANK_ORDER: Rank[] = ['white', 'yellow', 'orange', 'green', 'blue', 'brown', 'black'];

export interface RankGroup {
  rank: Rank;
  chapters: Chapter[];
  /** The rank Andrei wears now (holds the current chapter). */
  current: boolean;
  /** "Childhood", "2016", "2017–2019", "2020 onward". */
  period: string;
}

/** Display typography only: year ranges get an en dash. */
export const dash = (s: string) => s.replace(/(\d)\s*-\s*(\d)/g, '$1–$2');

const years = (s: string) => s.match(/\d{4}/g) ?? [];

export function rankGroups(chapters: Chapter[], onward: (year: string) => string): RankGroup[] {
  return RANK_ORDER.map((rank) => {
    const list = chapters.filter((c) => c.rank === rank);
    if (!list.length) return null;
    const current = list.some((c) => c.current);
    const first = years(list[0].period)[0];
    let period: string;
    if (!first) period = dash(list[0].period);
    else if (current) period = onward(first);
    else {
      const last = years(list[list.length - 1].period).pop() ?? first;
      period = first === last ? first : `${first}–${last}`;
    }
    return { rank, chapters: list, current, period };
  }).filter((g): g is RankGroup => g !== null);
}

/** The ranks after the one being worn now: drawn dashed, "not yet". */
export function futureRanks(groups: RankGroup[]): Rank[] {
  const worn = groups.find((g) => g.current) ?? groups[groups.length - 1];
  return worn ? RANK_ORDER.slice(RANK_ORDER.indexOf(worn.rank) + 1) : [];
}

/** Inline custom properties that colour one rank (see belt.css for the tokens). */
export const rankStyle = (rank: Rank) =>
  `--rk: var(--r-${rank}); --rk-ink: var(--r-${rank}-ink); --rk-edge: var(--r-${rank}-edge); --rk-shade: var(--r-${rank}-shade)`;
