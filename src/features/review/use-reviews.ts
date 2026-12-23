import { useEffect, useState } from 'react';

import { load, save } from '@/services/storage';

import { scheduleReview, type Reviews } from './schedule';

const STORAGE_KEY = 'review/fr/schedule';

function parse(saved: string | null): Reviews {
  if (!saved) return {};
  try {
    return JSON.parse(saved);
  } catch {
    return {};
  }
}

/** Remembers when each word comes back. Returns null until the saved schedule has loaded. */
export function useReviews() {
  const [reviews, setReviews] = useState<Reviews | null>(null);

  useEffect(() => {
    load(STORAGE_KEY).then((saved) => setReviews(parse(saved)));
  }, []);

  if (reviews === null) return null;

  function record(wordId: string, knew: boolean) {
    const updated = { ...reviews, [wordId]: scheduleReview(reviews?.[wordId], knew, new Date()) };
    setReviews(updated);
    save(STORAGE_KEY, JSON.stringify(updated));
  }

  return { reviews, record };
}
