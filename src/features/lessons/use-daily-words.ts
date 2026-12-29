import { useEffect, useState } from 'react';

import words from '@/content/fr/words.json';
import { useToday } from '@/hooks/use-today';
import { load, save } from '@/services/storage';

import { getTodaysWords } from './daily-words';
import { useSeenWords } from './use-seen-words';

const STORAGE_KEY = 'lessons/fr/current-word';

/** Today's new words, and which one you are on. Returns null until your progress has loaded. */
export function useDailyWords() {
  const today = useToday();
  const seenWords = useSeenWords();
  // undefined means the saved word has not been read from the device yet.
  const [currentId, setCurrentId] = useState<string | null>();

  useEffect(() => {
    load(STORAGE_KEY).then(setCurrentId);
  }, []);

  if (!seenWords || currentId === undefined) return null;

  const { seen, markSeen } = seenWords;
  const todaysWords = getTodaysWords(words, seen, today);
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
    save(STORAGE_KEY, nextId);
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
