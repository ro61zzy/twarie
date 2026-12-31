import { GAP, hasCharacters } from './lesson';

/** Mixes the words up. Never gives them back in the right order, unless they are all the same. */
export function shuffleWords(words: string[], random = Math.random) {
  const shuffled = [...words];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  if (!isSameOrder(shuffled, words)) return shuffled;

  // By chance nothing changed, so move the first word to the end.
  const [first, ...rest] = shuffled;
  return [...rest, first];
}

/** Compares the words themselves, so two identical words can swap places. */
export function isSameOrder(answer: string[], words: string[]) {
  return answer.length === words.length && answer.every((word, index) => word === words[index]);
}

/** Makes a sentence. Chinese is written without spaces. */
export function joinWords(words: string[]) {
  return words.join(words.some(hasCharacters) ? '' : ' ');
}

export function fillGap(text: string, answer: string) {
  return text.replace(GAP, () => answer);
}
