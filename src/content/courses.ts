import type { Explanation, Lesson } from '@/features/lessons/lesson';

import greetings from './fr/lessons/greetings/lesson.json';
import greetingsEn from './fr/lessons/greetings/en.json';
import frenchWords from './fr/words.json';

type Course = {
  wordIds: string[];
  /** In the suggested order. Explanations are found by the learner's language, such as `en`. */
  lessons: { lesson: Lesson; explanations: Record<string, Explanation> }[];
};

/** Every course, found by the language it teaches. */
export const courses: Record<string, Course> = {
  fr: {
    wordIds: frenchWords.map(({ id }) => id),
    lessons: [{ lesson: greetings as Lesson, explanations: { en: greetingsEn } }],
  },
};
