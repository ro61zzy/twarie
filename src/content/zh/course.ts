import type { Course } from '@/features/lessons/journey';
import type { Lesson } from '@/features/lessons/lesson';

import chapters from '../kenya/chapters/chapters.json';
import chaptersEn from '../kenya/chapters/en.json';
import chaptersFr from '../kenya/chapters/fr.json';
import chaptersSw from '../kenya/chapters/sw.json';
import arrivingEn from './lessons/arriving/en.json';
import arrivingFr from './lessons/arriving/fr.json';
import arriving from './lessons/arriving/lesson.json';
import arrivingSw from './lessons/arriving/sw.json';
import askingWordsEn from './lessons/asking-words/en.json';
import askingWordsFr from './lessons/asking-words/fr.json';
import askingWords from './lessons/asking-words/lesson.json';
import askingWordsSw from './lessons/asking-words/sw.json';
import buyingBreadEn from './lessons/buying-bread/en.json';
import buyingBreadFr from './lessons/buying-bread/fr.json';
import buyingBread from './lessons/buying-bread/lesson.json';
import buyingBreadSw from './lessons/buying-bread/sw.json';
import buyingFruitEn from './lessons/buying-fruit/en.json';
import buyingFruitFr from './lessons/buying-fruit/fr.json';
import buyingFruit from './lessons/buying-fruit/lesson.json';
import buyingFruitSw from './lessons/buying-fruit/sw.json';
import greetingsEn from './lessons/greetings/en.json';
import greetingsFr from './lessons/greetings/fr.json';
import greetings from './lessons/greetings/lesson.json';
import greetingsSw from './lessons/greetings/sw.json';
import leftAndRightEn from './lessons/left-and-right/en.json';
import leftAndRightFr from './lessons/left-and-right/fr.json';
import leftAndRight from './lessons/left-and-right/lesson.json';
import leftAndRightSw from './lessons/left-and-right/sw.json';
import myCountryEn from './lessons/my-country/en.json';
import myCountryFr from './lessons/my-country/fr.json';
import myCountry from './lessons/my-country/lesson.json';
import myCountrySw from './lessons/my-country/sw.json';
import myFamilyEn from './lessons/my-family/en.json';
import myFamilyFr from './lessons/my-family/fr.json';
import myFamily from './lessons/my-family/lesson.json';
import myFamilySw from './lessons/my-family/sw.json';
import myWorkEn from './lessons/my-work/en.json';
import myWorkFr from './lessons/my-work/fr.json';
import myWork from './lessons/my-work/lesson.json';
import myWorkSw from './lessons/my-work/sw.json';
import niceToMeetYouEn from './lessons/nice-to-meet-you/en.json';
import niceToMeetYouFr from './lessons/nice-to-meet-you/fr.json';
import niceToMeetYou from './lessons/nice-to-meet-you/lesson.json';
import niceToMeetYouSw from './lessons/nice-to-meet-you/sw.json';
import notUnderstandingEn from './lessons/not-understanding/en.json';
import notUnderstandingFr from './lessons/not-understanding/fr.json';
import notUnderstanding from './lessons/not-understanding/lesson.json';
import notUnderstandingSw from './lessons/not-understanding/sw.json';
import onTheBusEn from './lessons/on-the-bus/en.json';
import onTheBusFr from './lessons/on-the-bus/fr.json';
import onTheBus from './lessons/on-the-bus/lesson.json';
import onTheBusSw from './lessons/on-the-bus/sw.json';
import oneToTenEn from './lessons/one-to-ten/en.json';
import oneToTenFr from './lessons/one-to-ten/fr.json';
import oneToTen from './lessons/one-to-ten/lesson.json';
import oneToTenSw from './lessons/one-to-ten/sw.json';
import openingHoursEn from './lessons/opening-hours/en.json';
import openingHoursFr from './lessons/opening-hours/fr.json';
import openingHours from './lessons/opening-hours/lesson.json';
import openingHoursSw from './lessons/opening-hours/sw.json';
import orderingFoodEn from './lessons/ordering-food/en.json';
import orderingFoodFr from './lessons/ordering-food/fr.json';
import orderingFood from './lessons/ordering-food/lesson.json';
import orderingFoodSw from './lessons/ordering-food/sw.json';
import payingEn from './lessons/paying/en.json';
import payingFr from './lessons/paying/fr.json';
import paying from './lessons/paying/lesson.json';
import payingSw from './lessons/paying/sw.json';
import politeWordsEn from './lessons/polite-words/en.json';
import politeWordsFr from './lessons/polite-words/fr.json';
import politeWords from './lessons/polite-words/lesson.json';
import politeWordsSw from './lessons/polite-words/sw.json';
import speakingLanguagesEn from './lessons/speaking-languages/en.json';
import speakingLanguagesFr from './lessons/speaking-languages/fr.json';
import speakingLanguages from './lessons/speaking-languages/lesson.json';
import speakingLanguagesSw from './lessons/speaking-languages/sw.json';
import takingATaxiEn from './lessons/taking-a-taxi/en.json';
import takingATaxiFr from './lessons/taking-a-taxi/fr.json';
import takingATaxi from './lessons/taking-a-taxi/lesson.json';
import takingATaxiSw from './lessons/taking-a-taxi/sw.json';
import tellingTimeEn from './lessons/telling-time/en.json';
import tellingTimeFr from './lessons/telling-time/fr.json';
import tellingTime from './lessons/telling-time/lesson.json';
import tellingTimeSw from './lessons/telling-time/sw.json';
import theBillEn from './lessons/the-bill/en.json';
import theBillFr from './lessons/the-bill/fr.json';
import theBill from './lessons/the-bill/lesson.json';
import theBillSw from './lessons/the-bill/sw.json';
import tooExpensiveEn from './lessons/too-expensive/en.json';
import tooExpensiveFr from './lessons/too-expensive/fr.json';
import tooExpensive from './lessons/too-expensive/lesson.json';
import tooExpensiveSw from './lessons/too-expensive/sw.json';
import whatIDontEatEn from './lessons/what-i-dont-eat/en.json';
import whatIDontEatFr from './lessons/what-i-dont-eat/fr.json';
import whatIDontEat from './lessons/what-i-dont-eat/lesson.json';
import whatIDontEatSw from './lessons/what-i-dont-eat/sw.json';
import whatILikeEn from './lessons/what-i-like/en.json';
import whatILikeFr from './lessons/what-i-like/fr.json';
import whatILike from './lessons/what-i-like/lesson.json';
import whatILikeSw from './lessons/what-i-like/sw.json';
import whereIsItEn from './lessons/where-is-it/en.json';
import whereIsItFr from './lessons/where-is-it/fr.json';
import whereIsIt from './lessons/where-is-it/lesson.json';
import whereIsItSw from './lessons/where-is-it/sw.json';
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
    {
      lesson: takingATaxi as Lesson,
      explanations: { en: takingATaxiEn, fr: takingATaxiFr, sw: takingATaxiSw },
    },
    {
      lesson: whereIsIt as Lesson,
      explanations: { en: whereIsItEn, fr: whereIsItFr, sw: whereIsItSw },
    },
    {
      lesson: leftAndRight as Lesson,
      explanations: { en: leftAndRightEn, fr: leftAndRightFr, sw: leftAndRightSw },
    },
    {
      lesson: onTheBus as Lesson,
      explanations: { en: onTheBusEn, fr: onTheBusFr, sw: onTheBusSw },
    },
    {
      lesson: arriving as Lesson,
      explanations: { en: arrivingEn, fr: arrivingFr, sw: arrivingSw },
    },
    {
      lesson: oneToTen as Lesson,
      explanations: { en: oneToTenEn, fr: oneToTenFr, sw: oneToTenSw },
    },
    {
      lesson: tooExpensive as Lesson,
      explanations: { en: tooExpensiveEn, fr: tooExpensiveFr, sw: tooExpensiveSw },
    },
    {
      lesson: paying as Lesson,
      explanations: { en: payingEn, fr: payingFr, sw: payingSw },
    },
    {
      lesson: tellingTime as Lesson,
      explanations: { en: tellingTimeEn, fr: tellingTimeFr, sw: tellingTimeSw },
    },
    {
      lesson: openingHours as Lesson,
      explanations: { en: openingHoursEn, fr: openingHoursFr, sw: openingHoursSw },
    },
    {
      lesson: buyingFruit as Lesson,
      explanations: { en: buyingFruitEn, fr: buyingFruitFr, sw: buyingFruitSw },
    },
    {
      lesson: buyingBread as Lesson,
      explanations: { en: buyingBreadEn, fr: buyingBreadFr, sw: buyingBreadSw },
    },
    {
      lesson: orderingFood as Lesson,
      explanations: { en: orderingFoodEn, fr: orderingFoodFr, sw: orderingFoodSw },
    },
    {
      lesson: whatIDontEat as Lesson,
      explanations: { en: whatIDontEatEn, fr: whatIDontEatFr, sw: whatIDontEatSw },
    },
    {
      lesson: theBill as Lesson,
      explanations: { en: theBillEn, fr: theBillFr, sw: theBillSw },
    },
    {
      lesson: niceToMeetYou as Lesson,
      explanations: { en: niceToMeetYouEn, fr: niceToMeetYouFr, sw: niceToMeetYouSw },
    },
    {
      lesson: myCountry as Lesson,
      explanations: { en: myCountryEn, fr: myCountryFr, sw: myCountrySw },
    },
    {
      lesson: myWork as Lesson,
      explanations: { en: myWorkEn, fr: myWorkFr, sw: myWorkSw },
    },
    {
      lesson: myFamily as Lesson,
      explanations: { en: myFamilyEn, fr: myFamilyFr, sw: myFamilySw },
    },
    {
      lesson: whatILike as Lesson,
      explanations: { en: whatILikeEn, fr: whatILikeFr, sw: whatILikeSw },
    },
  ],
};
