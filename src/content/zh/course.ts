import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from '../kenya/chapters/chapters.json';
import chaptersEn from '../kenya/chapters/en.json';
import chaptersFr from '../kenya/chapters/fr.json';
import chaptersSw from '../kenya/chapters/sw.json';
import askingWordsEn from './lessons/asking-words/en.json';
import askingWordsFr from './lessons/asking-words/fr.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsSw from './lessons/asking-words/sw.json';
import greetingsEn from './lessons/greetings/en.json';
import greetingsFr from './lessons/greetings/fr.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsSw from './lessons/greetings/sw.json';
import notUnderstandingEn from './lessons/not-understanding/en.json';
import notUnderstandingFr from './lessons/not-understanding/fr.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingSw from './lessons/not-understanding/sw.json';
import politeWordsEn from './lessons/polite-words/en.json';
import politeWordsFr from './lessons/polite-words/fr.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsSw from './lessons/polite-words/sw.json';
import speakingLanguagesEn from './lessons/speaking-languages/en.json';
import speakingLanguagesFr from './lessons/speaking-languages/fr.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesSw from './lessons/speaking-languages/sw.json';
import wordsEn from './words/en.json';
import wordsFr from './words/fr.json';
import wordsSw from './words/sw.json';
import words from './words/words.json';

export const chinese: Course = {
  voice: 'zh-CN',
  words,
  wordTexts: { en: wordsEn, fr: wordsFr, sw: wordsSw },
  chapters,
  chapterTexts: { en: chaptersEn, fr: chaptersFr, sw: chaptersSw },
  lessons: [
    {
      lesson: greetings as Lesson,
      explanations: { en: greetingsEn, fr: greetingsFr, sw: greetingsSw },
    },
    {
      lesson: politeWords as Lesson,
      explanations: { en: politeWordsEn, fr: politeWordsFr, sw: politeWordsSw },
    },
    {
      lesson: notUnderstanding as Lesson,
      explanations: { en: notUnderstandingEn, fr: notUnderstandingFr, sw: notUnderstandingSw },
    },
    {
      lesson: speakingLanguages as Lesson,
      explanations: { en: speakingLanguagesEn, fr: speakingLanguagesFr, sw: speakingLanguagesSw },
    },
    {
      lesson: askingWords as Lesson,
      explanations: { en: askingWordsEn, fr: askingWordsFr, sw: askingWordsSw },
    },
  ],
};
