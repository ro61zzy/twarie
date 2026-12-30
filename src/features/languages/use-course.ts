import { courses } from '@/content/courses';

import { useLanguages } from './languages-provider';

export type ChosenCourse = NonNullable<ReturnType<typeof useCourse>>;

/**
 * The course the learner chose, and the language they speak.
 * Returns undefined while loading, and null if they have not chosen yet.
 */
export function useCourse() {
  const { languages } = useLanguages();
  if (!languages) return languages;

  const course = courses[languages.learns];
  return course ? { ...languages, course } : null;
}
