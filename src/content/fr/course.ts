import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from './chapters/chapters.json';
import chaptersEn from './chapters/en.json';
import chaptersSw from './chapters/sw.json';
import chaptersZh from './chapters/zh.json';
import arrivingEn from './lessons/arriving/en.json';
import arriving from './lessons/arriving/lesson.json';
import arrivingSw from './lessons/arriving/sw.json';
import arrivingZh from './lessons/arriving/zh.json';
import askingWordsEn from './lessons/asking-words/en.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsSw from './lessons/asking-words/sw.json';
import askingWordsZh from './lessons/asking-words/zh.json';
import buyingBreadEn from './lessons/buying-bread/en.json';
import buyingBread from './lessons/buying-bread/lesson.json';
import buyingBreadSw from './lessons/buying-bread/sw.json';
import buyingBreadZh from './lessons/buying-bread/zh.json';
import buyingFruitEn from './lessons/buying-fruit/en.json';
import buyingFruit from './lessons/buying-fruit/lesson.json';
import buyingFruitSw from './lessons/buying-fruit/sw.json';
import buyingFruitZh from './lessons/buying-fruit/zh.json';
import greetingsEn from './lessons/greetings/en.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsSw from './lessons/greetings/sw.json';
import greetingsZh from './lessons/greetings/zh.json';
import leftAndRightEn from './lessons/left-and-right/en.json';
import leftAndRight from './lessons/left-and-right/lesson.json';
import leftAndRightSw from './lessons/left-and-right/sw.json';
import leftAndRightZh from './lessons/left-and-right/zh.json';
import myCountryEn from './lessons/my-country/en.json';
import myCountry from './lessons/my-country/lesson.json';
import myCountrySw from './lessons/my-country/sw.json';
import myCountryZh from './lessons/my-country/zh.json';
import myFamilyEn from './lessons/my-family/en.json';
import myFamily from './lessons/my-family/lesson.json';
import myFamilySw from './lessons/my-family/sw.json';
import myFamilyZh from './lessons/my-family/zh.json';
import myWorkEn from './lessons/my-work/en.json';
import myWork from './lessons/my-work/lesson.json';
import myWorkSw from './lessons/my-work/sw.json';
import myWorkZh from './lessons/my-work/zh.json';
import niceToMeetYouEn from './lessons/nice-to-meet-you/en.json';
import niceToMeetYou from './lessons/nice-to-meet-you/lesson.json';
import niceToMeetYouSw from './lessons/nice-to-meet-you/sw.json';
import niceToMeetYouZh from './lessons/nice-to-meet-you/zh.json';
import notUnderstandingEn from './lessons/not-understanding/en.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingSw from './lessons/not-understanding/sw.json';
import notUnderstandingZh from './lessons/not-understanding/zh.json';
import onTheBusEn from './lessons/on-the-bus/en.json';
import onTheBus from './lessons/on-the-bus/lesson.json';
import onTheBusSw from './lessons/on-the-bus/sw.json';
import onTheBusZh from './lessons/on-the-bus/zh.json';
import oneToTenEn from './lessons/one-to-ten/en.json';
import oneToTen from './lessons/one-to-ten/lesson.json';
import oneToTenSw from './lessons/one-to-ten/sw.json';
import oneToTenZh from './lessons/one-to-ten/zh.json';
import openingHoursEn from './lessons/opening-hours/en.json';
import openingHours from './lessons/opening-hours/lesson.json';
import openingHoursSw from './lessons/opening-hours/sw.json';
import openingHoursZh from './lessons/opening-hours/zh.json';
import orderingFoodEn from './lessons/ordering-food/en.json';
import orderingFood from './lessons/ordering-food/lesson.json';
import orderingFoodSw from './lessons/ordering-food/sw.json';
import orderingFoodZh from './lessons/ordering-food/zh.json';
import payingEn from './lessons/paying/en.json';
import paying from './lessons/paying/lesson.json';
import payingSw from './lessons/paying/sw.json';
import payingZh from './lessons/paying/zh.json';
import politeWordsEn from './lessons/polite-words/en.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsSw from './lessons/polite-words/sw.json';
import politeWordsZh from './lessons/polite-words/zh.json';
import speakingLanguagesEn from './lessons/speaking-languages/en.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesSw from './lessons/speaking-languages/sw.json';
import speakingLanguagesZh from './lessons/speaking-languages/zh.json';
import takingATaxiEn from './lessons/taking-a-taxi/en.json';
import takingATaxi from './lessons/taking-a-taxi/lesson.json';
import takingATaxiSw from './lessons/taking-a-taxi/sw.json';
import takingATaxiZh from './lessons/taking-a-taxi/zh.json';
import tellingTimeEn from './lessons/telling-time/en.json';
import tellingTime from './lessons/telling-time/lesson.json';
import tellingTimeSw from './lessons/telling-time/sw.json';
import tellingTimeZh from './lessons/telling-time/zh.json';
import theBillEn from './lessons/the-bill/en.json';
import theBill from './lessons/the-bill/lesson.json';
import theBillSw from './lessons/the-bill/sw.json';
import theBillZh from './lessons/the-bill/zh.json';
import tooExpensiveEn from './lessons/too-expensive/en.json';
import tooExpensive from './lessons/too-expensive/lesson.json';
import tooExpensiveSw from './lessons/too-expensive/sw.json';
import tooExpensiveZh from './lessons/too-expensive/zh.json';
import whatIDontEatEn from './lessons/what-i-dont-eat/en.json';
import whatIDontEat from './lessons/what-i-dont-eat/lesson.json';
import whatIDontEatSw from './lessons/what-i-dont-eat/sw.json';
import whatIDontEatZh from './lessons/what-i-dont-eat/zh.json';
import whatILikeEn from './lessons/what-i-like/en.json';
import whatILike from './lessons/what-i-like/lesson.json';
import whatILikeSw from './lessons/what-i-like/sw.json';
import whatILikeZh from './lessons/what-i-like/zh.json';
import whereIsItEn from './lessons/where-is-it/en.json';
import whereIsIt from './lessons/where-is-it/lesson.json';
import whereIsItSw from './lessons/where-is-it/sw.json';
import whereIsItZh from './lessons/where-is-it/zh.json';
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
    {
      lesson: takingATaxi as Lesson,
      explanations: { en: takingATaxiEn, sw: takingATaxiSw, zh: takingATaxiZh },
    },
    {
      lesson: whereIsIt as Lesson,
      explanations: { en: whereIsItEn, sw: whereIsItSw, zh: whereIsItZh },
    },
    {
      lesson: leftAndRight as Lesson,
      explanations: { en: leftAndRightEn, sw: leftAndRightSw, zh: leftAndRightZh },
    },
    {
      lesson: onTheBus as Lesson,
      explanations: { en: onTheBusEn, sw: onTheBusSw, zh: onTheBusZh },
    },
    {
      lesson: arriving as Lesson,
      explanations: { en: arrivingEn, sw: arrivingSw, zh: arrivingZh },
    },
    {
      lesson: oneToTen as Lesson,
      explanations: { en: oneToTenEn, sw: oneToTenSw, zh: oneToTenZh },
    },
    {
      lesson: tooExpensive as Lesson,
      explanations: { en: tooExpensiveEn, sw: tooExpensiveSw, zh: tooExpensiveZh },
    },
    {
      lesson: paying as Lesson,
      explanations: { en: payingEn, sw: payingSw, zh: payingZh },
    },
    {
      lesson: tellingTime as Lesson,
      explanations: { en: tellingTimeEn, sw: tellingTimeSw, zh: tellingTimeZh },
    },
    {
      lesson: openingHours as Lesson,
      explanations: { en: openingHoursEn, sw: openingHoursSw, zh: openingHoursZh },
    },
    {
      lesson: buyingFruit as Lesson,
      explanations: { en: buyingFruitEn, sw: buyingFruitSw, zh: buyingFruitZh },
    },
    {
      lesson: buyingBread as Lesson,
      explanations: { en: buyingBreadEn, sw: buyingBreadSw, zh: buyingBreadZh },
    },
    {
      lesson: orderingFood as Lesson,
      explanations: { en: orderingFoodEn, sw: orderingFoodSw, zh: orderingFoodZh },
    },
    {
      lesson: whatIDontEat as Lesson,
      explanations: { en: whatIDontEatEn, sw: whatIDontEatSw, zh: whatIDontEatZh },
    },
    {
      lesson: theBill as Lesson,
      explanations: { en: theBillEn, sw: theBillSw, zh: theBillZh },
    },
    {
      lesson: niceToMeetYou as Lesson,
      explanations: { en: niceToMeetYouEn, sw: niceToMeetYouSw, zh: niceToMeetYouZh },
    },
    {
      lesson: myCountry as Lesson,
      explanations: { en: myCountryEn, sw: myCountrySw, zh: myCountryZh },
    },
    {
      lesson: myWork as Lesson,
      explanations: { en: myWorkEn, sw: myWorkSw, zh: myWorkZh },
    },
    {
      lesson: myFamily as Lesson,
      explanations: { en: myFamilyEn, sw: myFamilySw, zh: myFamilyZh },
    },
    {
      lesson: whatILike as Lesson,
      explanations: { en: whatILikeEn, sw: whatILikeSw, zh: whatILikeZh },
    },
  ],
};
