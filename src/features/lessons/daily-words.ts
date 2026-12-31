/** Until the learner chooses their own number. */
export const NEW_WORDS_PER_DAY = 5;

/** The day each word was first seen, as YYYY-MM-DD, found by word id. */
export type SeenWords = Record<string, string>;

/** Today's lesson: words first seen today, topped up with new ones to reach the daily limit. */
export function getTodaysWords<Word extends { id: string }>(
  words: Word[],
  seen: SeenWords,
  today: string,
  wordsPerDay = NEW_WORDS_PER_DAY,
) {
  return words.filter(({ id }) => !seen[id] || seen[id] === today).slice(0, wordsPerDay);
}
