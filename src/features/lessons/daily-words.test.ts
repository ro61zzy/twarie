import { getTodaysWords } from './daily-words';

const words = Array.from({ length: 12 }, (_, i) => ({ id: `w${i + 1}` }));
const ids = (list: { id: string }[]) => list.map((word) => word.id);

describe('getTodaysWords', () => {
  it('starts with the first 5 words', () => {
    expect(ids(getTodaysWords(words, {}, '2027-01-04'))).toEqual(['w1', 'w2', 'w3', 'w4', 'w5']);
  });

  it('keeps the same 5 words all day', () => {
    const seen = { w1: '2027-01-04', w2: '2027-01-04', w3: '2027-01-04', w4: '2027-01-04', w5: '2027-01-04' };
    expect(ids(getTodaysWords(words, seen, '2027-01-04'))).toEqual(['w1', 'w2', 'w3', 'w4', 'w5']);
  });

  it('moves on the next day, keeping words you did not get to', () => {
    const seen = { w1: '2027-01-04', w2: '2027-01-04' };
    expect(ids(getTodaysWords(words, seen, '2027-01-05'))).toEqual(['w3', 'w4', 'w5', 'w6', 'w7']);
  });

  it('gives what is left near the end, then nothing', () => {
    const seen = Object.fromEntries(words.slice(0, 10).map(({ id }) => [id, '2027-01-04']));
    expect(ids(getTodaysWords(words, seen, '2027-01-05'))).toEqual(['w11', 'w12']);
    const all = Object.fromEntries(words.map(({ id }) => [id, '2027-01-04']));
    expect(getTodaysWords(words, all, '2027-01-05')).toEqual([]);
  });

  it('follows the number of words the learner chose', () => {
    expect(getTodaysWords(words, {}, '2027-01-05', 3)).toHaveLength(3);
    expect(getTodaysWords(words, {}, '2027-01-05', 10)).toHaveLength(10);
  });
});
