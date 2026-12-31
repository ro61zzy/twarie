import { useEffect, useState } from 'react';

import { useText } from '@/features/languages/use-text';
import { startReminder, stopReminder } from '@/services/notifications';
import { loadJson, save } from '@/services/storage';

const STORAGE_KEY = 'settings/reminder-hour';

/** The daily reminder. It is off until the learner picks an hour. */
export function useReminder() {
  const text = useText();
  const [hour, setHour] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadJson<number | null>(STORAGE_KEY, null).then(setHour);
  }, []);

  async function chooseHour(chosen: number | null) {
    let started = false;
    try {
      if (chosen === null) await stopReminder();
      else started = await startReminder(chosen, 'Twarie', text('reminderText'));
    } catch (error) {
      console.warn('Could not change the reminder', error);
      setFailed(true);
      return;
    }

    setFailed(chosen !== null && !started);
    if (chosen !== null && !started) return;
    setHour(chosen);
    save(STORAGE_KEY, JSON.stringify(chosen));
  }

  return { hour, chooseHour, failed };
}
