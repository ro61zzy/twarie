import { useEffect, useState } from 'react';

import { useToday } from '@/hooks/use-today';
import { load, save } from '@/services/storage';

import { getTodaysWords } from './daily-words';
import { useSeenWords } from './use-seen-words';
import { useWordsPerDay } from './use-words-per-day';
import type { explainWords } from './words';

/** Today's new words, and which one you are on. Returns null until your progress has loaded. */
export function useDailyWords(language: string, words: ReturnType<typeof explainWords>) {
  const storageKey = `lessons/${language}/current-word`;
  const today = useToday();
  const seenWords = useSeenWords(language);
  const { wordsPerDay } = useWordsPerDay();
  // undefined means the saved word has not been read from the device yet.
  const [currentId, setCurrentId] = useState<string | null>();

  useEffect(() => {
    load(storageKey).then(setCurrentId);
  }, [storageKey]);

  if (!seenWords || !wordsPerDay || currentId === undefined) return null;

  const { seen, markSeen } = seenWords;
  const todaysWords = getTodaysWords(words, seen, today, wordsPerDay);
  // The saved word may be from an earlier day. If so, start from the first of today's.
  const index = Math.max(
    todaysWords.findIndex((word) => word.id === currentId),
    0,
  );
  const word = todaysWords.at(index);

  function next() {
    if (!word) return;
    markSeen(word.id);
    const nextId = todaysWords[(index + 1) % todaysWords.length].id;
    setCurrentId(nextId);
    save(storageKey, nextId);
  }

  return {
    todaysWords,
    seenCount: todaysWords.filter(({ id }) => seen[id]).length,
    word,
    position: index + 1,
    total: todaysWords.length,
    markSeen,
    next,
  };
}
