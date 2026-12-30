import { fillGap, isSameOrder, shuffleWords } from './exercises';

const words = ['Oui,', 'très', 'bien,', 'merci.'];

describe('shuffleWords', () => {
  it('keeps every word', () => {
    expect(shuffleWords(words).sort()).toEqual([...words].sort());
  });

  it('never gives away the answer', () => {
    // This random function leaves every word where it was.
    expect(shuffleWords(words, () => 0.999)).toEqual(['très', 'bien,', 'merci.', 'Oui,']);
    for (let i = 0; i < 200; i++) expect(isSameOrder(shuffleWords(words), words)).toBe(false);
  });
});

describe('isSameOrder', () => {
  it('needs every word in its place', () => {
    expect(isSameOrder(words, words)).toBe(true);
    expect(isSameOrder(words.slice(0, 3), words)).toBe(false);
    expect(isSameOrder(['très', 'Oui,', 'bien,', 'merci.'], words)).toBe(false);
  });
});

describe('fillGap', () => {
  it('puts the word in the gap', () => {
    expect(fillGap('Vous ___ bien ?', 'allez')).toBe('Vous allez bien ?');
  });
});
