import { explainWords } from './words';

const words = [
  { id: 'bonjour', word: 'bonjour', example: 'Bonjour !' },
  { id: 'merci', word: 'merci', example: 'Merci !' },
];

describe('explainWords', () => {
  it('adds the meaning in the language the learner speaks', () => {
    const [bonjour] = explainWords(words, { bonjour: { meaning: 'hujambo', translation: 'Hujambo!' } });
    expect(bonjour).toMatchObject({ word: 'bonjour', meaning: 'hujambo' });
  });

  it('leaves out words nobody has explained in that language yet', () => {
    const texts = { merci: { meaning: 'asante', translation: 'Asante!' } };
    expect(explainWords(words, texts).map(({ id }) => id)).toEqual(['merci']);
    expect(explainWords(words, undefined)).toEqual([]);
  });
});
