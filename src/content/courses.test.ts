import { findExplanationProblems, findLessonProblems } from '@/features/lessons/lesson';

import { courses } from './courses';

// Checks every lesson in the app, so a mistake in a JSON file shows up here and not on a phone.
describe.each(Object.entries(courses))('%s course', (_language, { lessons, wordIds }) => {
  it('gives every lesson its own id', () => {
    const ids = lessons.map(({ lesson }) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(lessons.map((entry) => ({ id: entry.lesson.id, ...entry })))('$id', (entry) => {
    it('has a complete lesson', () => {
      expect(findLessonProblems(entry.lesson, wordIds)).toEqual([]);
    });

    it('has at least one explanation', () => {
      expect(Object.keys(entry.explanations)).not.toHaveLength(0);
    });

    it.each(Object.entries(entry.explanations))('is fully explained in %s', (_code, explanation) => {
      expect(findExplanationProblems(entry.lesson, explanation)).toEqual([]);
    });
  });
});
