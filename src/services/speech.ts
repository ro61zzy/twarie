import * as Speech from 'expo-speech';

import { matchVoice } from '@/utils/match-voice';

/** Languages this device can read aloud. Null until they are known. */
let voiceLanguages: string[] | null = null;

export async function loadVoices() {
  const voices = await Speech.getAvailableVoicesAsync();
  voiceLanguages = voices.map((voice) => voice.language);
}

/** False only when we are sure the device has no voice for this language. */
export function canSpeak(language: string) {
  return !voiceLanguages?.length || matchVoice(voiceLanguages, language);
}

/**
 * Reads text aloud with the device's own voice. Several texts are read one after another.
 * `language` is a code such as `fr-FR`.
 */
export async function speak(text: string | string[], language: string) {
  // Stop first, so quick taps replace the current word instead of queueing up.
  await Speech.stop();
  // Silence is better than a voice from another language teaching the wrong sounds.
  if (!canSpeak(language)) return;
  for (const part of [text].flat()) Speech.speak(part, { language });
}

export function stopSpeaking() {
  return Speech.stop();
}
