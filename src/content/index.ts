import type { Lang, Story } from './types';
import { en } from './en';
import { ro } from './ro';
import { fr } from './fr';

const stories: Record<Lang, Story> = { en, ro, fr };

export function getStory(lang: Lang): Story {
  return stories[lang];
}
