import { bn } from './bn';
import { en } from './en';

export type TranslationDictionary = typeof bn;

export const translations = {
  bn,
  en,
};

export type Language = 'bn' | 'en';

export { bn, en };

