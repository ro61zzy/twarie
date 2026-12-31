import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from './chapters/chapters.json';
import chaptersEn from './chapters/en.json';
import chaptersSw from './chapters/sw.json';
import chaptersZh from './chapters/zh.json';
import askingWordsEn from './lessons/asking-words/en.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsSw from './lessons/asking-words/sw.json';
import askingWordsZh from './lessons/asking-words/zh.json';
import greetingsEn from './lessons/greetings/en.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsSw from './lessons/greetings/sw.json';
import greetingsZh from './lessons/greetings/zh.json';
import notUnderstandingEn from './lessons/not-understanding/en.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingSw from './lessons/not-understanding/sw.json';
import notUnderstandingZh from './lessons/not-understanding/zh.json';
import politeWordsEn from './lessons/polite-words/en.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsSw from './lessons/polite-words/sw.json';
import politeWordsZh from './lessons/polite-words/zh.json';
import speakingLanguagesEn from './lessons/speaking-languages/en.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesSw from './lessons/speaking-languages/sw.json';
import speakingLanguagesZh from './lessons/speaking-languages/zh.json';
import wordsEn from './words/en.json';
import wordsSw from './words/sw.json';
import words from './words/words.json';
import wordsZh from './words/zh.json';

export const french: Course = {
  voice: 'fr-FR',
  words,
  wordTexts: { en: wordsEn, sw: wordsSw, zh: wordsZh },
  chapters,
  chapterTexts: { en: chaptersEn, sw: chaptersSw, zh: chaptersZh },
  lessons: [
    {
      lesson: greetings as Lesson,
      explanations: { en: greetingsEn, sw: greetingsSw, zh: greetingsZh },
    },
    {
      lesson: politeWords as Lesson,
      explanations: { en: politeWordsEn, sw: politeWordsSw, zh: politeWordsZh },
    },
    {
      lesson: notUnderstanding as Lesson,
      explanations: { en: notUnderstandingEn, sw: notUnderstandingSw, zh: notUnderstandingZh },
    },
    {
      lesson: speakingLanguages as Lesson,
      explanations: { en: speakingLanguagesEn, sw: speakingLanguagesSw, zh: speakingLanguagesZh },
    },
    {
      lesson: askingWords as Lesson,
      explanations: { en: askingWordsEn, sw: askingWordsSw, zh: askingWordsZh },
    },
  ],
};
