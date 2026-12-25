import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';

import { loadJson, save } from '@/services/storage';

const STORAGE_KEY = 'settings/languages';

/** Language codes, such as `en` and `fr`. */
type Languages = { speaks: string; learns: string };

type LanguagesContextValue = {
  /** undefined while loading, null if they have not been chosen yet. */
  languages: Languages | null | undefined;
  chooseLanguages: (languages: Languages) => void;
};

const LanguagesContext = createContext<LanguagesContextValue | null>(null);

/** Shares the chosen languages with every screen, and remembers them on the device. */
export function LanguagesProvider({ children }: PropsWithChildren) {
  const [languages, setLanguages] = useState<Languages | null>();

  useEffect(() => {
    loadJson<Languages | null>(STORAGE_KEY, null).then(setLanguages);
  }, []);

  function chooseLanguages(chosen: Languages) {
    setLanguages(chosen);
    save(STORAGE_KEY, JSON.stringify(chosen));
  }

  return <LanguagesContext value={{ languages, chooseLanguages }}>{children}</LanguagesContext>;
}

export function useLanguages() {
  const value = use(LanguagesContext);
  if (!value) throw new Error('useLanguages needs LanguagesProvider above it');
  return value;
}
