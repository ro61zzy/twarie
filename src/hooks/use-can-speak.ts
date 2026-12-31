import { useEffect, useState } from 'react';

import { canSpeak, loadVoices } from '@/services/speech';

/** Whether this device can read `language` aloud. True until we know otherwise. */
export function useCanSpeak(language: string) {
  const [able, setAble] = useState(true);

  useEffect(() => {
    loadVoices()
      .then(() => setAble(canSpeak(language)))
      // If the voices can't be listed, still let people try.
      .catch(() => {});
  }, [language]);

  return able;
}
