import { findExplanationProblems, findLessonProblems } from '@/features/lessons/lesson';

import { courses } from './courses';

// Checks every lesson in the app, so a mistake in a JSON file shows up here and not on a phone.
describe.each(Object.entries(courses))('%s course', (_language, course) => {
  const { chapters, chapterTexts, lessons, words, wordTexts } = course;
  const wordIds = words.map(({ id }) => id);

  it('gives every word its own id, and only explains words it has', () => {
    expect(new Set(wordIds).size).toBe(wordIds.length);
    for (const texts of Object.values(wordTexts)) {
      expect(Object.keys(texts).filter((id) => !wordIds.includes(id))).toEqual([]);
    }
  });

  it("explains each lesson's words in every language the lesson is explained in", () => {
    const missing = lessons.flatMap(({ lesson, explanations }) =>
      Object.keys(explanations).flatMap((code) =>
        lesson.words.filter((id) => !wordTexts[code]?.[id]).map((id) => `${id} (${code})`),
      ),
    );
    expect(missing).toEqual([]);
  });

  it('puts every lesson in exactly one chapter', () => {
    const inChapters = chapters.flatMap((chapter) => chapter.lessons);
    expect(inChapters.sort()).toEqual(lessons.map(({ lesson }) => lesson.id).sort());
  });

  it('has chapter titles in every language it is explained in', () => {
    const languages = new Set(lessons.flatMap(({ explanations }) => Object.keys(explanations)));
    expect(Object.keys(chapterTexts).sort()).toEqual([...languages].sort());
    for (const text of Object.values(chapterTexts)) {
      expect(Object.keys(text.chapters).sort()).toEqual(chapters.map(({ id }) => id).sort());
      expect(Object.keys(text.stages).sort()).toEqual([...new Set(chapters.map(({ stage }) => stage))].sort());
    }
  });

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
