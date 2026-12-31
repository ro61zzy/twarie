import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from '../kenya/chapters/chapters.json';
import chaptersFr from '../kenya/chapters/fr.json';
import chaptersSw from '../kenya/chapters/sw.json';
import chaptersZh from '../kenya/chapters/zh.json';
import askingWordsFr from './lessons/asking-words/fr.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsSw from './lessons/asking-words/sw.json';
import askingWordsZh from './lessons/asking-words/zh.json';
import greetingsFr from './lessons/greetings/fr.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsSw from './lessons/greetings/sw.json';
import greetingsZh from './lessons/greetings/zh.json';
import notUnderstandingFr from './lessons/not-understanding/fr.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingSw from './lessons/not-understanding/sw.json';
import notUnderstandingZh from './lessons/not-understanding/zh.json';
import politeWordsFr from './lessons/polite-words/fr.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsSw from './lessons/polite-words/sw.json';
import politeWordsZh from './lessons/polite-words/zh.json';
import speakingLanguagesFr from './lessons/speaking-languages/fr.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesSw from './lessons/speaking-languages/sw.json';
import speakingLanguagesZh from './lessons/speaking-languages/zh.json';
import wordsFr from './words/fr.json';
import wordsSw from './words/sw.json';
import words from './words/words.json';
import wordsZh from './words/zh.json';

export const english: Course = {
  voice: 'en-GB',
  words,
  wordTexts: { fr: wordsFr, sw: wordsSw, zh: wordsZh },
  chapters,
  chapterTexts: { fr: chaptersFr, sw: chaptersSw, zh: chaptersZh },
  lessons: [
    {
      lesson: greetings as Lesson,
      explanations: { fr: greetingsFr, sw: greetingsSw, zh: greetingsZh },
    },
    {
      lesson: politeWords as Lesson,
      explanations: { fr: politeWordsFr, sw: politeWordsSw, zh: politeWordsZh },
    },
    {
      lesson: notUnderstanding as Lesson,
      explanations: { fr: notUnderstandingFr, sw: notUnderstandingSw, zh: notUnderstandingZh },
    },
    {
      lesson: speakingLanguages as Lesson,
      explanations: { fr: speakingLanguagesFr, sw: speakingLanguagesSw, zh: speakingLanguagesZh },
    },
    {
      lesson: askingWords as Lesson,
      explanations: { fr: askingWordsFr, sw: askingWordsSw, zh: askingWordsZh },
    },
  ],
};
