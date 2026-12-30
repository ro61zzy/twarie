import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { loadJson, save } from '@/services/storage';
import { toDay } from '@/utils/day';

import type { SeenWords } from './daily-words';

/**
 * Remembers which words you have been shown. Loads again each time you return to the screen.
 * Returns null until they have loaded.
 */
export function useSeenWords(language: string) {
  const [seen, setSeen] = useState<SeenWords | null>(null);
  const storageKey = `lessons/${language}/seen`;

  useFocusEffect(
    useCallback(() => {
      loadJson<SeenWords>(storageKey, {}).then(setSeen);
    }, [storageKey]),
  );

  if (seen === null) return null;

  /** Words already seen keep the day they were first seen. */
  async function markSeen(...wordIds: string[]) {
    const today = toDay(new Date());
    const updated = { ...Object.fromEntries(wordIds.map((id) => [id, today])), ...seen };
    setSeen(updated);
    await save(storageKey, JSON.stringify(updated));
  }

  return { seen, markSeen };
}
