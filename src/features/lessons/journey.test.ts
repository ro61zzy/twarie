import { getJourney } from './journey';
import type { Explanation, Lesson } from './lesson';

const entry = (id: string, ...languages: string[]) => ({
  lesson: { id } as Lesson,
  explanations: Object.fromEntries(languages.map((code) => [code, { title: `${id} ${code}` } as Explanation])),
});

const text = (code: string) => ({
  stages: { first: `First ${code}`, second: `Second ${code}` },
  chapters: {
    a: { title: `A ${code}`, summary: '' },
    b: { title: `B ${code}`, summary: '' },
    c: { title: `C ${code}`, summary: '' },
  },
});

const course = {
  chapters: [
    { id: 'a', stage: 'first', lessons: ['one', 'two'] },
    { id: 'b', stage: 'first', lessons: [] },
    { id: 'c', stage: 'second', lessons: [] },
  ],
  chapterTexts: { en: text('en'), sw: text('sw') },
  lessons: [entry('one', 'en', 'sw'), entry('two', 'en')],
};

describe('getJourney', () => {
  it('counts finished lessons in each chapter', () => {
    const [a, b] = getJourney(course, 'en', { one: '2027-01-04' });
    expect(a.lessons.map((lesson) => lesson.finished)).toEqual([true, false]);
    expect(a.finishedCount).toBe(1);
    expect(b.lessons).toEqual([]);
  });

  it('shows titles and lessons in the language the learner speaks', () => {
    const [a] = getJourney(course, 'sw', {});
    expect(a.title).toBe('A sw');
    expect(a.lessons.map((lesson) => lesson.title)).toEqual(['one sw']);
  });

  it('names a stage only on its first chapter', () => {
    const stages = getJourney(course, 'en', {}).map((chapter) => chapter.stageTitle);
    expect(stages).toEqual(['First en', undefined, 'Second en']);
  });
});
