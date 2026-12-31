import en from './en.json';
import fr from './fr.json';
import sw from './sw.json';
import zh from './zh.json';

export type AppText = typeof en;

/** The app's own words, such as buttons, found by language. Each file must have the same keys. */
export const appText: Record<string, AppText> = { en, sw, fr, zh };
