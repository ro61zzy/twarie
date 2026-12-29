import type { Chapter, ChapterText, LessonEntry } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import frenchChapters from './fr/chapters/chapters.json';
import frenchChaptersEn from './fr/chapters/en.json';
import greetings from './fr/lessons/greetings/lesson.json';
import greetingsEn from './fr/lessons/greetings/en.json';
import frenchWords from './fr/words.json';

type Course = {
  /** Which voice reads this language aloud. */
  voice: string;
  wordIds: string[];
  /** In the suggested order. */
  chapters: Chapter[];
  /** Chapter titles, found by the learner's language, such as `en`. */
  chapterTexts: Record<string, ChapterText>;
  /** Explanations are found by the learner's language. */
  lessons: LessonEntry[];
};

/** Every course, found by the language it teaches. */
export const courses: Record<string, Course> = {
  fr: {
    voice: 'fr-FR',
    wordIds: frenchWords.map(({ id }) => id),
    chapters: frenchChapters,
    chapterTexts: { en: frenchChaptersEn },
    lessons: [{ lesson: greetings as Lesson, explanations: { en: greetingsEn } }],
  },
};
