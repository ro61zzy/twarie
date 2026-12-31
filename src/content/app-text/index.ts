import en from './en.json';
import sw from './sw.json';

export type AppText = typeof en;

/** The app's own words, such as buttons, found by language. Each file must have the same keys. */
export const appText: Record<string, AppText> = { en, sw };
