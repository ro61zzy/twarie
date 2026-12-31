import { Redirect, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { NoVoiceNotice } from '@/components/no-voice-notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useCourse } from '@/features/languages/use-course';
import { useText } from '@/features/languages/use-text';
import {
  MissionPart,
  PatternPart,
  PhrasesPart,
  PracticePart,
  ScenePart,
  type LessonPartProps,
} from '@/features/lessons/lesson-parts';
import { RolePlayPart } from '@/features/lessons/role-play-part';
import { useFinishedLessons } from '@/features/lessons/use-finished-lessons';
import { useSeenWords } from '@/features/lessons/use-seen-words';
import { stopSpeaking } from '@/services/speech';

const PARTS = [ScenePart, PhrasesPart, PatternPart, PracticePart, RolePlayPart, MissionPart];

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chosen = useCourse();

  // Blank for a moment while your languages load.
  if (chosen === undefined) return <Screen />;

  const entry = chosen?.course.lessons.find(({ lesson }) => lesson.id === id);
  const explanation = chosen && entry?.explanations[chosen.speaks];
  if (!chosen || !entry || !explanation) return <Redirect href="/" />;

  return (
    <LessonSteps
      lesson={entry.lesson}
      explanation={explanation}
      voice={chosen.course.voice}
      language={chosen.learns}
    />
  );
}

function LessonSteps({ language, ...part }: LessonPartProps & { language: string }) {
  const router = useRouter();
  const text = useText();
  const finishedLessons = useFinishedLessons(language);
  const seenWords = useSeenWords(language);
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
    // Seen words come back in Practice on their own schedule.
    await seenWords?.markSeen(...lesson.words);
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

      <NoVoiceNotice voice={part.voice} />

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
