import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { loadJson, save } from '@/services/storage';
import { toDay } from '@/utils/day';

import type { FinishedLessons } from './journey';

/** Remembers which lessons are finished. Loads again each time you return to the screen. */
export function useFinishedLessons(language: string) {
  const [finished, setFinished] = useState<FinishedLessons | null>(null);
  const storageKey = `lessons/${language}/finished`;

  useFocusEffect(
    useCallback(() => {
      loadJson<FinishedLessons>(storageKey, {}).then(setFinished);
    }, [storageKey]),
  );

  if (finished === null) return null;

  async function finish(lessonId: string) {
    const updated = { ...finished, [lessonId]: toDay(new Date()) };
    setFinished(updated);
    await save(storageKey, JSON.stringify(updated));
  }

  return { finished, finish };
}
