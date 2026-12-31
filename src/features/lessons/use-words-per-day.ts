import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { loadJson, save } from '@/services/storage';

import { NEW_WORDS_PER_DAY } from './daily-words';

const STORAGE_KEY = 'settings/words-per-day';

/** How many new words the learner wants each day. Null until it has loaded. */
export function useWordsPerDay() {
  const [wordsPerDay, setWordsPerDay] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadJson(STORAGE_KEY, NEW_WORDS_PER_DAY).then(setWordsPerDay);
    }, []),
  );

  function chooseWordsPerDay(count: number) {
    setWordsPerDay(count);
    save(STORAGE_KEY, JSON.stringify(count));
  }

  return { wordsPerDay, chooseWordsPerDay };
}
