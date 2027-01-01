import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from '../kenya/chapters/chapters.json';
import chaptersFr from '../kenya/chapters/fr.json';
import chaptersSw from '../kenya/chapters/sw.json';
import chaptersZh from '../kenya/chapters/zh.json';
import arrivingFr from './lessons/arriving/fr.json';
import arriving from './lessons/arriving/lesson.json';
import arrivingSw from './lessons/arriving/sw.json';
import arrivingZh from './lessons/arriving/zh.json';
import askingWordsFr from './lessons/asking-words/fr.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsSw from './lessons/asking-words/sw.json';
import askingWordsZh from './lessons/asking-words/zh.json';
import buyingBreadFr from './lessons/buying-bread/fr.json';
import buyingBread from './lessons/buying-bread/lesson.json';
import buyingBreadSw from './lessons/buying-bread/sw.json';
import buyingBreadZh from './lessons/buying-bread/zh.json';
import buyingFruitFr from './lessons/buying-fruit/fr.json';
import buyingFruit from './lessons/buying-fruit/lesson.json';
import buyingFruitSw from './lessons/buying-fruit/sw.json';
import buyingFruitZh from './lessons/buying-fruit/zh.json';
import greetingsFr from './lessons/greetings/fr.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsSw from './lessons/greetings/sw.json';
import greetingsZh from './lessons/greetings/zh.json';
import leftAndRightFr from './lessons/left-and-right/fr.json';
import leftAndRight from './lessons/left-and-right/lesson.json';
import leftAndRightSw from './lessons/left-and-right/sw.json';
import leftAndRightZh from './lessons/left-and-right/zh.json';
import myCountryFr from './lessons/my-country/fr.json';
import myCountry from './lessons/my-country/lesson.json';
import myCountrySw from './lessons/my-country/sw.json';
import myCountryZh from './lessons/my-country/zh.json';
import myFamilyFr from './lessons/my-family/fr.json';
import myFamily from './lessons/my-family/lesson.json';
import myFamilySw from './lessons/my-family/sw.json';
import myFamilyZh from './lessons/my-family/zh.json';
import myWorkFr from './lessons/my-work/fr.json';
import myWork from './lessons/my-work/lesson.json';
import myWorkSw from './lessons/my-work/sw.json';
import myWorkZh from './lessons/my-work/zh.json';
import niceToMeetYouFr from './lessons/nice-to-meet-you/fr.json';
import niceToMeetYou from './lessons/nice-to-meet-you/lesson.json';
import niceToMeetYouSw from './lessons/nice-to-meet-you/sw.json';
import niceToMeetYouZh from './lessons/nice-to-meet-you/zh.json';
import notUnderstandingFr from './lessons/not-understanding/fr.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingSw from './lessons/not-understanding/sw.json';
import notUnderstandingZh from './lessons/not-understanding/zh.json';
import onTheBusFr from './lessons/on-the-bus/fr.json';
import onTheBus from './lessons/on-the-bus/lesson.json';
import onTheBusSw from './lessons/on-the-bus/sw.json';
import onTheBusZh from './lessons/on-the-bus/zh.json';
import oneToTenFr from './lessons/one-to-ten/fr.json';
import oneToTen from './lessons/one-to-ten/lesson.json';
import oneToTenSw from './lessons/one-to-ten/sw.json';
import oneToTenZh from './lessons/one-to-ten/zh.json';
import openingHoursFr from './lessons/opening-hours/fr.json';
import openingHours from './lessons/opening-hours/lesson.json';
import openingHoursSw from './lessons/opening-hours/sw.json';
import openingHoursZh from './lessons/opening-hours/zh.json';
import orderingFoodFr from './lessons/ordering-food/fr.json';
import orderingFood from './lessons/ordering-food/lesson.json';
import orderingFoodSw from './lessons/ordering-food/sw.json';
import orderingFoodZh from './lessons/ordering-food/zh.json';
import payingFr from './lessons/paying/fr.json';
import paying from './lessons/paying/lesson.json';
import payingSw from './lessons/paying/sw.json';
import payingZh from './lessons/paying/zh.json';
import politeWordsFr from './lessons/polite-words/fr.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsSw from './lessons/polite-words/sw.json';
import politeWordsZh from './lessons/polite-words/zh.json';
import speakingLanguagesFr from './lessons/speaking-languages/fr.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesSw from './lessons/speaking-languages/sw.json';
import speakingLanguagesZh from './lessons/speaking-languages/zh.json';
import takingATaxiFr from './lessons/taking-a-taxi/fr.json';
import takingATaxi from './lessons/taking-a-taxi/lesson.json';
import takingATaxiSw from './lessons/taking-a-taxi/sw.json';
import takingATaxiZh from './lessons/taking-a-taxi/zh.json';
import tellingTimeFr from './lessons/telling-time/fr.json';
import tellingTime from './lessons/telling-time/lesson.json';
import tellingTimeSw from './lessons/telling-time/sw.json';
import tellingTimeZh from './lessons/telling-time/zh.json';
import theBillFr from './lessons/the-bill/fr.json';
import theBill from './lessons/the-bill/lesson.json';
import theBillSw from './lessons/the-bill/sw.json';
import theBillZh from './lessons/the-bill/zh.json';
import tooExpensiveFr from './lessons/too-expensive/fr.json';
import tooExpensive from './lessons/too-expensive/lesson.json';
import tooExpensiveSw from './lessons/too-expensive/sw.json';
import tooExpensiveZh from './lessons/too-expensive/zh.json';
import whatIDontEatFr from './lessons/what-i-dont-eat/fr.json';
import whatIDontEat from './lessons/what-i-dont-eat/lesson.json';
import whatIDontEatSw from './lessons/what-i-dont-eat/sw.json';
import whatIDontEatZh from './lessons/what-i-dont-eat/zh.json';
import whatILikeFr from './lessons/what-i-like/fr.json';
import whatILike from './lessons/what-i-like/lesson.json';
import whatILikeSw from './lessons/what-i-like/sw.json';
import whatILikeZh from './lessons/what-i-like/zh.json';
import whereIsItFr from './lessons/where-is-it/fr.json';
import whereIsIt from './lessons/where-is-it/lesson.json';
import whereIsItSw from './lessons/where-is-it/sw.json';
import whereIsItZh from './lessons/where-is-it/zh.json';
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
    {
      lesson: takingATaxi as Lesson,
      explanations: { fr: takingATaxiFr, sw: takingATaxiSw, zh: takingATaxiZh },
    },
    {
      lesson: whereIsIt as Lesson,
      explanations: { fr: whereIsItFr, sw: whereIsItSw, zh: whereIsItZh },
    },
    {
      lesson: leftAndRight as Lesson,
      explanations: { fr: leftAndRightFr, sw: leftAndRightSw, zh: leftAndRightZh },
    },
    {
      lesson: onTheBus as Lesson,
      explanations: { fr: onTheBusFr, sw: onTheBusSw, zh: onTheBusZh },
    },
    {
      lesson: arriving as Lesson,
      explanations: { fr: arrivingFr, sw: arrivingSw, zh: arrivingZh },
    },
    {
      lesson: oneToTen as Lesson,
      explanations: { fr: oneToTenFr, sw: oneToTenSw, zh: oneToTenZh },
    },
    {
      lesson: tooExpensive as Lesson,
      explanations: { fr: tooExpensiveFr, sw: tooExpensiveSw, zh: tooExpensiveZh },
    },
    {
      lesson: paying as Lesson,
      explanations: { fr: payingFr, sw: payingSw, zh: payingZh },
    },
    {
      lesson: tellingTime as Lesson,
      explanations: { fr: tellingTimeFr, sw: tellingTimeSw, zh: tellingTimeZh },
    },
    {
      lesson: openingHours as Lesson,
      explanations: { fr: openingHoursFr, sw: openingHoursSw, zh: openingHoursZh },
    },
    {
      lesson: buyingFruit as Lesson,
      explanations: { fr: buyingFruitFr, sw: buyingFruitSw, zh: buyingFruitZh },
    },
    {
      lesson: buyingBread as Lesson,
      explanations: { fr: buyingBreadFr, sw: buyingBreadSw, zh: buyingBreadZh },
    },
    {
      lesson: orderingFood as Lesson,
      explanations: { fr: orderingFoodFr, sw: orderingFoodSw, zh: orderingFoodZh },
    },
    {
      lesson: whatIDontEat as Lesson,
      explanations: { fr: whatIDontEatFr, sw: whatIDontEatSw, zh: whatIDontEatZh },
    },
    {
      lesson: theBill as Lesson,
      explanations: { fr: theBillFr, sw: theBillSw, zh: theBillZh },
    },
    {
      lesson: niceToMeetYou as Lesson,
      explanations: { fr: niceToMeetYouFr, sw: niceToMeetYouSw, zh: niceToMeetYouZh },
    },
    {
      lesson: myCountry as Lesson,
      explanations: { fr: myCountryFr, sw: myCountrySw, zh: myCountryZh },
    },
    {
      lesson: myWork as Lesson,
      explanations: { fr: myWorkFr, sw: myWorkSw, zh: myWorkZh },
    },
    {
      lesson: myFamily as Lesson,
      explanations: { fr: myFamilyFr, sw: myFamilySw, zh: myFamilyZh },
    },
    {
      lesson: whatILike as Lesson,
      explanations: { fr: whatILikeFr, sw: whatILikeSw, zh: whatILikeZh },
    },
  ],
};
