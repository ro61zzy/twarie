import { useEffect, useState } from 'react';

import { loadJson, save } from '@/services/storage';

import { scheduleReview, type Reviews } from './schedule';

/** Remembers when each word comes back. Returns null until the saved schedule has loaded. */
export function useReviews(language: string) {
  const storageKey = `review/${language}/schedule`;
  const [reviews, setReviews] = useState<Reviews | null>(null);

  useEffect(() => {
    loadJson<Reviews>(storageKey, {}).then(setReviews);
  }, [storageKey]);

  if (reviews === null) return null;

  function record(wordId: string, knew: boolean) {
    const updated = { ...reviews, [wordId]: scheduleReview(reviews?.[wordId], knew, new Date()) };
    setReviews(updated);
    save(storageKey, JSON.stringify(updated));
  }

  return { reviews, record };
}
