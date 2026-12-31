/** A word in the language being learned, with an example sentence. */
export type Word = {
  id: string;
  word: string;
  example: string;
  /** How to pronounce them, for writing a beginner can't read yet, such as pinyin for Chinese. */
  reading?: string;
  exampleReading?: string;
};

/** Meanings and translated examples in one language the learner speaks, found by word id. */
export type WordTexts = Record<string, { meaning: string; translation: string }>;

/** The words explained in the learner's language, together with what they mean. */
export function explainWords(words: Word[], texts: WordTexts = {}) {
  return words.flatMap((word) => {
    const text = texts[word.id];
    return text ? [{ ...word, ...text }] : [];
  });
}
