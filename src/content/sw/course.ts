import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from '../kenya/chapters/chapters.json';
import chaptersEn from '../kenya/chapters/en.json';
import chaptersFr from '../kenya/chapters/fr.json';
import chaptersZh from '../kenya/chapters/zh.json';
import arrivingEn from './lessons/arriving/en.json';
import arrivingFr from './lessons/arriving/fr.json';
import arriving from './lessons/arriving/lesson.json';
import arrivingZh from './lessons/arriving/zh.json';
import askingWordsEn from './lessons/asking-words/en.json';
import askingWordsFr from './lessons/asking-words/fr.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsZh from './lessons/asking-words/zh.json';
import buyingBreadEn from './lessons/buying-bread/en.json';
import buyingBreadFr from './lessons/buying-bread/fr.json';
import buyingBread from './lessons/buying-bread/lesson.json';
import buyingBreadZh from './lessons/buying-bread/zh.json';
import buyingFruitEn from './lessons/buying-fruit/en.json';
import buyingFruitFr from './lessons/buying-fruit/fr.json';
import buyingFruit from './lessons/buying-fruit/lesson.json';
import buyingFruitZh from './lessons/buying-fruit/zh.json';
import greetingsEn from './lessons/greetings/en.json';
import greetingsFr from './lessons/greetings/fr.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsZh from './lessons/greetings/zh.json';
import leftAndRightEn from './lessons/left-and-right/en.json';
import leftAndRightFr from './lessons/left-and-right/fr.json';
import leftAndRight from './lessons/left-and-right/lesson.json';
import leftAndRightZh from './lessons/left-and-right/zh.json';
import myCountryEn from './lessons/my-country/en.json';
import myCountryFr from './lessons/my-country/fr.json';
import myCountry from './lessons/my-country/lesson.json';
import myCountryZh from './lessons/my-country/zh.json';
import myFamilyEn from './lessons/my-family/en.json';
import myFamilyFr from './lessons/my-family/fr.json';
import myFamily from './lessons/my-family/lesson.json';
import myFamilyZh from './lessons/my-family/zh.json';
import myWorkEn from './lessons/my-work/en.json';
import myWorkFr from './lessons/my-work/fr.json';
import myWork from './lessons/my-work/lesson.json';
import myWorkZh from './lessons/my-work/zh.json';
import niceToMeetYouEn from './lessons/nice-to-meet-you/en.json';
import niceToMeetYouFr from './lessons/nice-to-meet-you/fr.json';
import niceToMeetYou from './lessons/nice-to-meet-you/lesson.json';
import niceToMeetYouZh from './lessons/nice-to-meet-you/zh.json';
import notUnderstandingEn from './lessons/not-understanding/en.json';
import notUnderstandingFr from './lessons/not-understanding/fr.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingZh from './lessons/not-understanding/zh.json';
import onTheBusEn from './lessons/on-the-bus/en.json';
import onTheBusFr from './lessons/on-the-bus/fr.json';
import onTheBus from './lessons/on-the-bus/lesson.json';
import onTheBusZh from './lessons/on-the-bus/zh.json';
import oneToTenEn from './lessons/one-to-ten/en.json';
import oneToTenFr from './lessons/one-to-ten/fr.json';
import oneToTen from './lessons/one-to-ten/lesson.json';
import oneToTenZh from './lessons/one-to-ten/zh.json';
import openingHoursEn from './lessons/opening-hours/en.json';
import openingHoursFr from './lessons/opening-hours/fr.json';
import openingHours from './lessons/opening-hours/lesson.json';
import openingHoursZh from './lessons/opening-hours/zh.json';
import orderingFoodEn from './lessons/ordering-food/en.json';
import orderingFoodFr from './lessons/ordering-food/fr.json';
import orderingFood from './lessons/ordering-food/lesson.json';
import orderingFoodZh from './lessons/ordering-food/zh.json';
import payingEn from './lessons/paying/en.json';
import payingFr from './lessons/paying/fr.json';
import paying from './lessons/paying/lesson.json';
import payingZh from './lessons/paying/zh.json';
import politeWordsEn from './lessons/polite-words/en.json';
import politeWordsFr from './lessons/polite-words/fr.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsZh from './lessons/polite-words/zh.json';
import speakingLanguagesEn from './lessons/speaking-languages/en.json';
import speakingLanguagesFr from './lessons/speaking-languages/fr.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesZh from './lessons/speaking-languages/zh.json';
import takingATaxiEn from './lessons/taking-a-taxi/en.json';
import takingATaxiFr from './lessons/taking-a-taxi/fr.json';
import takingATaxi from './lessons/taking-a-taxi/lesson.json';
import takingATaxiZh from './lessons/taking-a-taxi/zh.json';
import tellingTimeEn from './lessons/telling-time/en.json';
import tellingTimeFr from './lessons/telling-time/fr.json';
import tellingTime from './lessons/telling-time/lesson.json';
import tellingTimeZh from './lessons/telling-time/zh.json';
import theBillEn from './lessons/the-bill/en.json';
import theBillFr from './lessons/the-bill/fr.json';
import theBill from './lessons/the-bill/lesson.json';
import theBillZh from './lessons/the-bill/zh.json';
import tooExpensiveEn from './lessons/too-expensive/en.json';
import tooExpensiveFr from './lessons/too-expensive/fr.json';
import tooExpensive from './lessons/too-expensive/lesson.json';
import tooExpensiveZh from './lessons/too-expensive/zh.json';
import whatIDontEatEn from './lessons/what-i-dont-eat/en.json';
import whatIDontEatFr from './lessons/what-i-dont-eat/fr.json';
import whatIDontEat from './lessons/what-i-dont-eat/lesson.json';
import whatIDontEatZh from './lessons/what-i-dont-eat/zh.json';
import whatILikeEn from './lessons/what-i-like/en.json';
import whatILikeFr from './lessons/what-i-like/fr.json';
import whatILike from './lessons/what-i-like/lesson.json';
import whatILikeZh from './lessons/what-i-like/zh.json';
import whereIsItEn from './lessons/where-is-it/en.json';
import whereIsItFr from './lessons/where-is-it/fr.json';
import whereIsIt from './lessons/where-is-it/lesson.json';
import whereIsItZh from './lessons/where-is-it/zh.json';
import wordsEn from './words/en.json';
import wordsFr from './words/fr.json';
import words from './words/words.json';
import wordsZh from './words/zh.json';

export const swahili: Course = {
  voice: 'sw-KE',
  words,
  wordTexts: { en: wordsEn, fr: wordsFr, zh: wordsZh },
  chapters,
  chapterTexts: { en: chaptersEn, fr: chaptersFr, zh: chaptersZh },
  lessons: [
    {
      lesson: greetings as Lesson,
      explanations: { en: greetingsEn, fr: greetingsFr, zh: greetingsZh },
    },
    {
      lesson: politeWords as Lesson,
      explanations: { en: politeWordsEn, fr: politeWordsFr, zh: politeWordsZh },
    },
    {
      lesson: notUnderstanding as Lesson,
      explanations: { en: notUnderstandingEn, fr: notUnderstandingFr, zh: notUnderstandingZh },
    },
    {
      lesson: speakingLanguages as Lesson,
      explanations: { en: speakingLanguagesEn, fr: speakingLanguagesFr, zh: speakingLanguagesZh },
    },
    {
      lesson: askingWords as Lesson,
      explanations: { en: askingWordsEn, fr: askingWordsFr, zh: askingWordsZh },
    },
    {
      lesson: takingATaxi as Lesson,
      explanations: { en: takingATaxiEn, fr: takingATaxiFr, zh: takingATaxiZh },
    },
    {
      lesson: whereIsIt as Lesson,
      explanations: { en: whereIsItEn, fr: whereIsItFr, zh: whereIsItZh },
    },
    {
      lesson: leftAndRight as Lesson,
      explanations: { en: leftAndRightEn, fr: leftAndRightFr, zh: leftAndRightZh },
    },
    {
      lesson: onTheBus as Lesson,
      explanations: { en: onTheBusEn, fr: onTheBusFr, zh: onTheBusZh },
    },
    {
      lesson: arriving as Lesson,
      explanations: { en: arrivingEn, fr: arrivingFr, zh: arrivingZh },
    },
    {
      lesson: oneToTen as Lesson,
      explanations: { en: oneToTenEn, fr: oneToTenFr, zh: oneToTenZh },
    },
    {
      lesson: tooExpensive as Lesson,
      explanations: { en: tooExpensiveEn, fr: tooExpensiveFr, zh: tooExpensiveZh },
    },
    {
      lesson: paying as Lesson,
      explanations: { en: payingEn, fr: payingFr, zh: payingZh },
    },
    {
      lesson: tellingTime as Lesson,
      explanations: { en: tellingTimeEn, fr: tellingTimeFr, zh: tellingTimeZh },
    },
    {
      lesson: openingHours as Lesson,
      explanations: { en: openingHoursEn, fr: openingHoursFr, zh: openingHoursZh },
    },
    {
      lesson: buyingFruit as Lesson,
      explanations: { en: buyingFruitEn, fr: buyingFruitFr, zh: buyingFruitZh },
    },
    {
      lesson: buyingBread as Lesson,
      explanations: { en: buyingBreadEn, fr: buyingBreadFr, zh: buyingBreadZh },
    },
    {
      lesson: orderingFood as Lesson,
      explanations: { en: orderingFoodEn, fr: orderingFoodFr, zh: orderingFoodZh },
    },
    {
      lesson: whatIDontEat as Lesson,
      explanations: { en: whatIDontEatEn, fr: whatIDontEatFr, zh: whatIDontEatZh },
    },
    {
      lesson: theBill as Lesson,
      explanations: { en: theBillEn, fr: theBillFr, zh: theBillZh },
    },
    {
      lesson: niceToMeetYou as Lesson,
      explanations: { en: niceToMeetYouEn, fr: niceToMeetYouFr, zh: niceToMeetYouZh },
    },
    {
      lesson: myCountry as Lesson,
      explanations: { en: myCountryEn, fr: myCountryFr, zh: myCountryZh },
    },
    {
      lesson: myWork as Lesson,
      explanations: { en: myWorkEn, fr: myWorkFr, zh: myWorkZh },
    },
    {
      lesson: myFamily as Lesson,
      explanations: { en: myFamilyEn, fr: myFamilyFr, zh: myFamilyZh },
    },
    {
      lesson: whatILike as Lesson,
      explanations: { en: whatILikeEn, fr: whatILikeFr, zh: whatILikeZh },
    },
  ],
};
