import { courses } from '../courses';

import { appText } from './index';

/** The blanks in a text, such as {total}. */
const getBlanks = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe.each(Object.entries(appText))('app text in %s', (_language, texts) => {
  it('has the same keys as English', () => {
    expect(Object.keys(texts).sort()).toEqual(Object.keys(appText.en).sort());
  });

  it('keeps the same blanks as English', () => {
    for (const [key, english] of Object.entries(appText.en)) {
      const text = texts[key as keyof typeof texts];
      expect({ key, blanks: getBlanks(text) }).toEqual({ key, blanks: getBlanks(english) });
    }
  });
});

it('has app text for every language a lesson is explained in', () => {
  const languages = Object.values(courses).flatMap(({ lessons }) =>
    lessons.flatMap(({ explanations }) => Object.keys(explanations)),
  );
  expect([...new Set(languages)].filter((code) => !appText[code])).toEqual([]);
});
