import { Redirect, useRouter } from 'expo-router';
import { Fragment } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { courses } from '@/content/courses';
import { useLanguages } from '@/features/languages/languages-provider';
import { useText } from '@/features/languages/use-text';
import { getJourney } from '@/features/lessons/journey';
import { useDailyWords } from '@/features/lessons/use-daily-words';
import { useFinishedLessons } from '@/features/lessons/use-finished-lessons';

export default function HomeScreen() {
  const { languages } = useLanguages();

  if (languages === null) return <Redirect href="/languages" />;
  // Blank for a moment while your languages load.
  if (!languages) return <Screen />;

  return <Journey speaks={languages.speaks} learns={languages.learns} />;
}

function Journey({ speaks, learns }: { speaks: string; learns: string }) {
  const router = useRouter();
  const text = useText();
  const dailyWords = useDailyWords();
  const finishedLessons = useFinishedLessons(learns);

  if (!dailyWords || !finishedLessons) return <Screen />;

  const { todaysWords, seenCount } = dailyWords;

  return (
    <Screen>
      <Card>
        <ThemedText type="smallBold">{text('todaysWords')}</ThemedText>
        <ThemedText>
          {todaysWords.map(({ word }) => word).join(' · ') || text('noNewWords')}
        </ThemedText>
        {todaysWords.length > 0 && (
          <ThemedText type="small" themeColor="textSecondary">
            {text('wordsSeen', { seen: seenCount, total: todaysWords.length })}
          </ThemedText>
        )}
        <Button title={text('learnWords')} onPress={() => router.push('/words')} primary />
        <Button title={text('practice')} onPress={() => router.push('/practice')} primary />
      </Card>

      {getJourney(courses[learns], speaks, finishedLessons.finished).map((chapter) => (
        <Fragment key={chapter.id}>
          {chapter.stageTitle && <ThemedText type="subtitle">{chapter.stageTitle}</ThemedText>}
          <Card>
            <ThemedText type="smallBold">
              {chapter.number}. {chapter.title}
            </ThemedText>
            <ThemedText type="small">{chapter.summary}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {chapter.lessons.length === 0
                ? text('comingSoon')
                : text('lessonsFinished', {
                    finished: chapter.finishedCount,
                    total: chapter.lessons.length,
                  })}
            </ThemedText>
            {chapter.lessons.map((lesson) => (
              <Button
                key={lesson.id}
                title={lesson.finished ? `✓ ${lesson.title}` : lesson.title}
                onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
                primary
              />
            ))}
          </Card>
        </Fragment>
      ))}

      <Button title={text('languages')} onPress={() => router.push('/languages')} />
    </Screen>
  );
}
