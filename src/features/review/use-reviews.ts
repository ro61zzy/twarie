import { useEffect, useState } from 'react';

import { loadJson, save } from '@/services/storage';

import { scheduleReview, type Reviews } from './schedule';

const STORAGE_KEY = 'review/fr/schedule';

/** Remembers when each word comes back. Returns null until the saved schedule has loaded. */
export function useReviews() {
  const [reviews, setReviews] = useState<Reviews | null>(null);

  useEffect(() => {
    loadJson<Reviews>(STORAGE_KEY, {}).then(setReviews);
  }, []);

  if (reviews === null) return null;

  function record(wordId: string, knew: boolean) {
    const updated = { ...reviews, [wordId]: scheduleReview(reviews?.[wordId], knew, new Date()) };
    setReviews(updated);
    save(STORAGE_KEY, JSON.stringify(updated));
  }

  return { reviews, record };
}
