import { appText, type AppText } from '@/content/app-text';

import { fillText } from './fill-text';
import { useLanguages } from './languages-provider';

/** Returns a function that gives the app's text in the language the learner speaks. */
export function useText() {
  const { languages } = useLanguages();
  const text = appText[languages?.speaks ?? 'en'] ?? appText.en;
  return (key: keyof AppText, values?: Record<string, string | number>) => fillText(text[key], values);
}
