import { useEffect, useState } from 'react';

import { load, save } from '@/services/storage';

const STORAGE_KEY = 'review/fr/answers';

type Answer = { knew: boolean; answeredAt: string };
/** The latest answer for each word, found by the word's id. */
type Answers = Record<string, Answer>;

function parse(saved: string | null): Answers {
  if (!saved) return {};
  try {
    return JSON.parse(saved);
  } catch {
    return {};
  }
}

/** Remembers which words you knew or forgot. Returns null until the saved answers have loaded. */
export function useAnswers() {
  const [answers, setAnswers] = useState<Answers | null>(null);

  useEffect(() => {
    load(STORAGE_KEY).then((saved) => setAnswers(parse(saved)));
  }, []);

  if (answers === null) return null;

  function record(wordId: string, knew: boolean) {
    const updated = { ...answers, [wordId]: { knew, answeredAt: new Date().toISOString() } };
    setAnswers(updated);
    save(STORAGE_KEY, JSON.stringify(updated));
  }

  return { answers, record };
}
