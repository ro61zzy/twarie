import type { Explanation, Lesson } from './lesson';
import type { Word, WordTexts } from './words';

/** A step in the journey. `stage` groups chapters, and `lessons` are lesson ids. */
export type Chapter = { id: string; stage: string; lessons: string[] };

export type ChapterText = {
  stages: Record<string, string>;
  chapters: Record<string, { title: string; summary: string }>;
};

export type LessonEntry = { lesson: Lesson; explanations: Record<string, Explanation> };

export type Course = {
  /** Which voice reads this language aloud, such as `fr-FR`. */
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

/** The day each lesson was finished, as YYYY-MM-DD, found by lesson id. */
export type FinishedLessons = Record<string, string>;

/** The journey as one learner sees it: titles in their language, and which lessons are finished. */
export function getJourney(
  course: Pick<Course, 'chapters' | 'chapterTexts' | 'lessons'>,
  speaks: string,
  finished: FinishedLessons,
) {
  const texts = course.chapterTexts[speaks];
  if (!texts) return [];

  return course.chapters.map((chapter, index) => {
    // Only lessons that are explained in the learner's language.
    const lessons = chapter.lessons.flatMap((id) => {
      const entry = course.lessons.find(({ lesson }) => lesson.id === id);
      const explanation = entry?.explanations[speaks];
      return explanation ? [{ id, title: explanation.title, finished: Boolean(finished[id]) }] : [];
    });

    const startsStage = chapter.stage !== course.chapters[index - 1]?.stage;
    return {
      id: chapter.id,
      number: index + 1,
      /** Set on the first chapter of each stage. */
      stageTitle: startsStage ? texts.stages[chapter.stage] : undefined,
      ...texts.chapters[chapter.id],
      lessons,
      finishedCount: lessons.filter((lesson) => lesson.finished).length,
    };
  });
}
