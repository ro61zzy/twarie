/** Text in the language being learned. Explanations refer to it by its id. */
type Line = {
  id: string;
  text: string;
  /** How to pronounce it, for writing a beginner can't read yet, such as pinyin for Chinese. */
  reading?: string;
};

export type Exercise =
  /** Hear a phrase and pick its meaning. Everything here is a phrase id. */
  | { id: string; type: 'listen'; phrase: string; options: string[] }
  /** Put words in order. They are stored in the right order, and the app shuffles them. */
  | { id: string; type: 'order'; words: string[] }
  /** Pick the missing word. The gap in the text is written as ___. */
  | { id: string; type: 'fill'; text: string; reading?: string; answer: string; options: string[] }
  /** Hear a phrase, then say it aloud. */
  | { id: string; type: 'say'; phrase: string };

/** Everything in the language being learned, with no explanations. */
export type Lesson = {
  id: string;
  /** True until a fluent speaker has checked it. */
  draft: boolean;
  scene: (Line & { speaker: string })[];
  phrases: Line[];
  pattern: Line[];
  practice: Exercise[];
  /** How to pronounce the words in "order" and "fill" exercises, when they need it. */
  readings?: Record<string, string>;
  /** Ids from words.json that this lesson teaches. */
  words: string[];
};

/** The same lesson explained in one language the learner already speaks. */
export type Explanation = {
  draft: boolean;
  title: string;
  /** Where the scene takes place, and why you are there. */
  setting: string;
  /** Translations of the scene, by line id. */
  scene: Record<string, string>;
  phrases: Record<string, { meaning: string; note?: string }>;
  pattern: { title: string; explanation: string; examples: Record<string, string> };
  /** What the finished sentence means, for each "order" and "fill" exercise. */
  practice: Record<string, string>;
  /** Something to do in real life. */
  mission: string;
};

export const GAP = '___';

/** Chinese characters, which need a reading and are written without spaces. */
export const hasCharacters = (text: string) => /[\u4e00-\u9fff]/.test(text);

const ids = (items: { id: string }[]) => items.map(({ id }) => id);

function findRepeats(values: string[]) {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

/** Lists what is wrong with a lesson in plain words. An empty list means it is ready to use. */
export function findLessonProblems(lesson: Lesson, wordIds: string[]) {
  const problems: string[] = [];
  const phraseIds = ids(lesson.phrases);

  for (const part of ['scene', 'phrases', 'pattern', 'practice', 'words'] as const) {
    if (lesson[part].length === 0) problems.push(`${part} is empty`);
  }
  for (const part of ['scene', 'phrases', 'pattern', 'practice'] as const) {
    for (const id of findRepeats(ids(lesson[part]))) problems.push(`${part} uses the id "${id}" twice`);
  }
  for (const line of [...lesson.scene, ...lesson.phrases, ...lesson.pattern]) {
    if (!line.text.trim()) problems.push(`"${line.id}" has no text`);
    if (hasCharacters(line.text) && !line.reading) problems.push(`"${line.text}" has no reading`);
  }
  for (const word of lesson.words) {
    if (!wordIds.includes(word)) problems.push(`words has "${word}", which is not in words.json`);
  }

  for (const exercise of lesson.practice) {
    const report = (problem: string) => problems.push(`practice "${exercise.id}" ${problem}`);

    if (exercise.type === 'listen' || exercise.type === 'say') {
      const used = exercise.type === 'listen' ? [exercise.phrase, ...exercise.options] : [exercise.phrase];
      for (const id of new Set(used)) {
        if (!phraseIds.includes(id)) report(`uses "${id}", which is not a phrase`);
      }
    }
    if (exercise.type === 'listen' || exercise.type === 'fill') {
      const answer = exercise.type === 'listen' ? exercise.phrase : exercise.answer;
      if (!exercise.options.includes(answer)) report('does not offer the right answer');
      if (exercise.options.length < 2) report('needs at least 2 options');
      for (const option of findRepeats(exercise.options)) report(`offers "${option}" twice`);
    }
    if (exercise.type === 'fill' && exercise.text.split(GAP).length !== 2) {
      report(`needs exactly one ${GAP}`);
    }
    if (exercise.type === 'order' && exercise.words.length < 3) report('needs at least 3 words');
    if (exercise.type === 'fill' && hasCharacters(exercise.text) && !exercise.reading) {
      report('has no reading');
    }
    if (exercise.type === 'order' || exercise.type === 'fill') {
      for (const word of exercise.type === 'order' ? exercise.words : exercise.options) {
        if (hasCharacters(word) && !lesson.readings?.[word]) report(`has no reading for "${word}"`);
      }
    }
  }

  return problems;
}

/** Lists what an explanation is missing, or still has after the lesson changed. */
export function findExplanationProblems(lesson: Lesson, explanation: Explanation) {
  const problems: string[] = [];

  function compare(part: string, expected: string[], texts: Record<string, string>) {
    for (const id of expected) {
      if (!texts[id]?.trim()) problems.push(`${part} does not explain "${id}"`);
    }
    for (const id of Object.keys(texts)) {
      if (!expected.includes(id)) problems.push(`${part} explains "${id}", which is not in the lesson`);
    }
  }

  const { title, setting, mission, pattern } = explanation;
  const general = { title, setting, mission, patternTitle: pattern.title, pattern: pattern.explanation };
  compare('the explanation', Object.keys(general), general);
  compare('scene', ids(lesson.scene), explanation.scene);
  compare('pattern', ids(lesson.pattern), pattern.examples);

  const meanings = Object.entries(explanation.phrases).map(([id, { meaning }]) => [id, meaning]);
  compare('phrases', ids(lesson.phrases), Object.fromEntries(meanings));

  const needMeaning = lesson.practice.filter(({ type }) => type === 'order' || type === 'fill');
  compare('practice', ids(needMeaning), explanation.practice);

  return problems;
}
