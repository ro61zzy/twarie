import * as Speech from 'expo-speech';

/**
 * Reads text aloud with the device's own voice. Several texts are read one after another.
 * `language` is a code such as `fr-FR`.
 */
export async function speak(text: string | string[], language: string) {
  // Stop first, so quick taps replace the current word instead of queueing up.
  await Speech.stop();
  for (const part of [text].flat()) Speech.speak(part, { language });
}

export function stopSpeaking() {
  return Speech.stop();
}
