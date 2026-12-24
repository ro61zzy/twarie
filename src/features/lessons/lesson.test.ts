import {
  findExplanationProblems,
  findLessonProblems,
  type Exercise,
  type Explanation,
  type Lesson,
} from './lesson';

const lesson: Lesson = {
  id: 'test',
  draft: true,
  scene: [{ id: '1', speaker: 'A', text: 'Bonjour.' }],
  phrases: [
    { id: 'bonjour', text: 'Bonjour' },
    { id: 'merci', text: 'Merci' },
  ],
  pattern: [{ id: '1', text: 'Ça va ?' }],
  practice: [{ id: '1', type: 'fill', text: 'Ça ___ ?', answer: 'va', options: ['va', 'bien'] }],
  words: ['bonjour'],
};

const explanation: Explanation = {
  draft: true,
  title: 'Title',
  setting: 'Setting',
  scene: { '1': 'Hello.' },
  phrases: { bonjour: { meaning: 'Hello' }, merci: { meaning: 'Thanks' } },
  pattern: { title: 'Pattern', explanation: 'How it works', examples: { '1': 'How are you?' } },
  practice: { '1': 'How are you?' },
  mission: 'Mission',
};

const problemsWith = (exercise: Exercise) =>
  findLessonProblems({ ...lesson, practice: [exercise] }, ['bonjour']);

describe('findLessonProblems', () => {
  it('accepts a good lesson', () => {
    expect(findLessonProblems(lesson, ['bonjour'])).toEqual([]);
  });

  it('finds empty parts, repeated ids, blank text and unknown words', () => {
    const broken = {
      ...lesson,
      scene: [],
      phrases: [...lesson.phrases, { id: 'merci', text: ' ' }],
      words: ['nope'],
    };
    expect(findLessonProblems(broken, ['bonjour'])).toEqual([
      'scene is empty',
      'phrases uses the id "merci" twice',
      '"merci" has no text',
      'words has "nope", which is not in words.json',
    ]);
  });

  it('finds exercises that cannot be answered', () => {
    expect(problemsWith({ id: '1', type: 'listen', phrase: 'bonjour', options: ['merci', 'merci'] })).toEqual([
      'practice "1" does not offer the right answer',
      'practice "1" offers "merci" twice',
    ]);
    expect(problemsWith({ id: '1', type: 'fill', text: 'Ça va ?', answer: 'va', options: ['va'] })).toEqual([
      'practice "1" needs at least 2 options',
      'practice "1" needs exactly one ___',
    ]);
    expect(problemsWith({ id: '1', type: 'say', phrase: 'nope' })).toEqual([
      'practice "1" uses "nope", which is not a phrase',
    ]);
    expect(problemsWith({ id: '1', type: 'order', words: ['Ça', 'va'] })).toEqual([
      'practice "1" needs at least 3 words',
    ]);
  });
});

describe('findExplanationProblems', () => {
  it('accepts a complete explanation', () => {
    expect(findExplanationProblems(lesson, explanation)).toEqual([]);
  });

  it('finds missing and left-over explanations', () => {
    const broken = { ...explanation, mission: '', scene: { '2': 'Old line' }, practice: {} };
    expect(findExplanationProblems(lesson, broken)).toEqual([
      'the explanation does not explain "mission"',
      'scene does not explain "1"',
      'scene explains "2", which is not in the lesson',
      'practice does not explain "1"',
    ]);
  });
});
