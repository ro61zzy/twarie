import { useEffect, useState } from 'react';

import words from '@/content/fr/words.json';
import { load, save } from '@/services/storage';

const STORAGE_KEY = 'lessons/fr/current-word';

/** Remembers which word you are on, even after the app closes. */
export function useCurrentWord() {
  // null means the saved word has not been read from the device yet.
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    load(STORAGE_KEY).then((savedId) => {
      const savedIndex = words.findIndex((word) => word.id === savedId);
      // -1 means nothing is saved, or that word was removed. Start from the first word.
      setIndex(Math.max(savedIndex, 0));
    });
  }, []);

  if (index === null) return null;

  const nextIndex = (index + 1) % words.length;

  function next() {
    setIndex(nextIndex);
    save(STORAGE_KEY, words[nextIndex].id);
  }

  return { word: words[index], position: index + 1, total: words.length, next };
}
