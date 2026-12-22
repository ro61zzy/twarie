import * as Speech from 'expo-speech';

/** Reads text aloud with the device's own voice. `language` is a code such as `fr-FR`. */
export async function speak(text: string, language: string) {
  // Stop first, so quick taps replace the current word instead of queueing up.
  await Speech.stop();
  Speech.speak(text, { language });
}
