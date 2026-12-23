import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { toDay } from '@/utils/day';

/** Today as YYYY-MM-DD. Checks again when you return to the app, in case it stayed open overnight. */
export function useToday() {
  const [today, setToday] = useState(() => toDay(new Date()));

  useEffect(() => {
    const subscription = AppState.addEventListener('change', () => setToday(toDay(new Date())));
    return () => subscription.remove();
  }, []);

  return today;
}
