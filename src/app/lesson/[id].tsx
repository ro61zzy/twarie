import { Redirect, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { courses } from '@/content/courses';
import { useLanguages } from '@/features/languages/languages-provider';
import { useText } from '@/features/languages/use-text';
import {
  MissionPart,
  PatternPart,
  PhrasesPart,
  ScenePart,
  type LessonPartProps,
} from '@/features/lessons/lesson-parts';
import { useFinishedLessons } from '@/features/lessons/use-finished-lessons';
import { stopSpeaking } from '@/services/speech';

const PARTS = [ScenePart, PhrasesPart, PatternPart, MissionPart];

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { languages } = useLanguages();

  // Blank for a moment while your languages load.
  if (languages === undefined) return <Screen />;

  const course = languages && courses[languages.learns];
  const entry = course?.lessons.find(({ lesson }) => lesson.id === id);
  const explanation = languages && entry?.explanations[languages.speaks];
  if (!course || !entry || !explanation) return <Redirect href="/" />;

  return (
    <LessonSteps
      lesson={entry.lesson}
      explanation={explanation}
      voice={course.voice}
      language={languages.learns}
    />
  );
}

function LessonSteps({ language, ...part }: LessonPartProps & { language: string }) {
  const router = useRouter();
  const text = useText();
  const finishedLessons = useFinishedLessons(language);
  const [position, setPosition] = useState(0);

  const { lesson, explanation } = part;
  const Part = PARTS[position];
  const isLast = position === PARTS.length - 1;

  // Stop reading aloud when you move to another part or leave the lesson.
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [position]);

  async function finish() {
    await finishedLessons?.finish(lesson.id);
    router.dismissTo('/');
  }

  return (
    // The key starts each part at the top of the page.
    <Screen key={position}>
      <Stack.Screen options={{ title: explanation.title }} />
      <ThemedText type="small" themeColor="textSecondary">
        {text('lessonPosition', { position: position + 1, total: PARTS.length })}
      </ThemedText>
      {(lesson.draft || explanation.draft) && (
        <ThemedText type="small" themeColor="textSecondary">
          {text('draftLesson')}
        </ThemedText>
      )}

      <Part {...part} />

      {isLast ? (
        <Button title={text('finishLesson')} onPress={finish} primary />
      ) : (
        <Button title={text('continue')} onPress={() => setPosition(position + 1)} primary />
      )}
      {position > 0 && <Button title={text('back')} onPress={() => setPosition(position - 1)} />}
    </Screen>
  );
}
