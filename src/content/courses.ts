import type { Chapter, ChapterText, LessonEntry } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';
import type { Word, WordTexts } from '@/features/lessons/words';

import frenchChapters from './fr/chapters/chapters.json';
import frenchChaptersEn from './fr/chapters/en.json';
import askingWords from './fr/lessons/asking-words/lesson.json';
import askingWordsEn from './fr/lessons/asking-words/en.json';
import greetings from './fr/lessons/greetings/lesson.json';
import greetingsEn from './fr/lessons/greetings/en.json';
import notUnderstanding from './fr/lessons/not-understanding/lesson.json';
import notUnderstandingEn from './fr/lessons/not-understanding/en.json';
import politeWords from './fr/lessons/polite-words/lesson.json';
import politeWordsEn from './fr/lessons/polite-words/en.json';
import speakingLanguages from './fr/lessons/speaking-languages/lesson.json';
import speakingLanguagesEn from './fr/lessons/speaking-languages/en.json';
import frenchWordsEn from './fr/words/en.json';
import frenchWords from './fr/words/words.json';

type Course = {
  /** Which voice reads this language aloud. */
  voice: string;
  /** In the order they are taught. */
  words: Word[];
  /** What the words mean, found by the learner's language, such as `en`. */
  wordTexts: Record<string, WordTexts>;
  /** In the suggested order. */
  chapters: Chapter[];
  /** Chapter titles, found by the learner's language. */
  chapterTexts: Record<string, ChapterText>;
  /** Explanations are found by the learner's language. */
  lessons: LessonEntry[];
};

/** Every course, found by the language it teaches. */
export const courses: Record<string, Course> = {
  fr: {
    voice: 'fr-FR',
    words: frenchWords,
    wordTexts: { en: frenchWordsEn },
    chapters: frenchChapters,
    chapterTexts: { en: frenchChaptersEn },
    lessons: [
      { lesson: greetings as Lesson, explanations: { en: greetingsEn } },
      { lesson: politeWords as Lesson, explanations: { en: politeWordsEn } },
      { lesson: notUnderstanding as Lesson, explanations: { en: notUnderstandingEn } },
      { lesson: speakingLanguages as Lesson, explanations: { en: speakingLanguagesEn } },
      { lesson: askingWords as Lesson, explanations: { en: askingWordsEn } },
    ],
  },
};
