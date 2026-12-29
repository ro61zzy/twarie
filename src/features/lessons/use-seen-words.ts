import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { loadJson, save } from '@/services/storage';
import { toDay } from '@/utils/day';

import type { SeenWords } from './daily-words';

const STORAGE_KEY = 'lessons/fr/seen';

/**
 * Remembers which words you have been shown. Loads again each time you return to the screen.
 * Returns null until they have loaded.
 */
export function useSeenWords() {
  const [seen, setSeen] = useState<SeenWords | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadJson<SeenWords>(STORAGE_KEY, {}).then(setSeen);
    }, []),
  );

  if (seen === null) return null;

  function markSeen(wordId: string) {
    if (seen?.[wordId]) return;
    const updated = { ...seen, [wordId]: toDay(new Date()) };
    setSeen(updated);
    save(STORAGE_KEY, JSON.stringify(updated));
  }

  return { seen, markSeen };
}
