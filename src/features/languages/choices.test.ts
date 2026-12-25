import { getLanguagesToLearn, getLanguagesToSpeak } from './choices';

const explainedIn = (...languages: string[]) => ({
  lessons: [{ explanations: Object.fromEntries(languages.map((language) => [language, {}])) }],
});

const courses = { fr: explainedIn('en', 'sw'), es: explainedIn('en', 'pt'), en: explainedIn('pt') };

describe('language choices', () => {
  it('lists each language a course is explained in once', () => {
    expect(getLanguagesToSpeak(courses)).toEqual(['en', 'sw', 'pt']);
  });

  it('never needs English in between', () => {
    expect(getLanguagesToLearn(courses, 'pt')).toEqual(['es', 'en']);
    expect(getLanguagesToLearn(courses, 'sw')).toEqual(['fr']);
  });

  it('does not offer the language you already speak', () => {
    const withEnglishInEnglish = { ...courses, en: explainedIn('en') };
    expect(getLanguagesToLearn(withEnglishInEnglish, 'en')).toEqual(['fr', 'es']);
  });
});
