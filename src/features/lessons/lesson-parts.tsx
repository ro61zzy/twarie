import { useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { useText } from '@/features/languages/use-text';
import { useCanSpeak } from '@/hooks/use-can-speak';
import { speak } from '@/services/speech';

import { ExerciseCard } from './exercise-cards';
import type { Explanation, Lesson } from './lesson';
import { SpokenLine } from './spoken-line';

export type LessonPartProps = { lesson: Lesson; explanation: Explanation; voice: string };

export function ScenePart({ lesson, explanation, voice }: LessonPartProps) {
  const text = useText();
  const [showTranslation, setShowTranslation] = useState(false);
  const lines = lesson.scene.map((line) => line.text);
  const canSpeak = useCanSpeak(voice);

  return (
    <>
      <ThemedText type="subtitle">{text('scene')}</ThemedText>
      <ThemedText>{explanation.setting}</ThemedText>
      {canSpeak && (
        <>
          <Button title={text('playScene')} onPress={() => speak(lines, voice)} />
          <ThemedText type="small" themeColor="textSecondary">
            {text('tapToHear')}
          </ThemedText>
        </>
      )}
      {lesson.scene.map((line) => (
        <SpokenLine key={line.id} text={line.text} speaker={line.speaker} voice={voice}>
          {showTranslation && (
            <ThemedText themeColor="textSecondary">{explanation.scene[line.id]}</ThemedText>
          )}
        </SpokenLine>
      ))}
      <Button
        title={text(showTranslation ? 'hideTranslation' : 'showTranslation')}
        onPress={() => setShowTranslation(!showTranslation)}
      />
    </>
  );
}

export function PhrasesPart({ lesson, explanation, voice }: LessonPartProps) {
  const text = useText();
  const canSpeak = useCanSpeak(voice);

  return (
    <>
      <ThemedText type="subtitle">{text('keyPhrases')}</ThemedText>
      {canSpeak && (
        <ThemedText type="small" themeColor="textSecondary">
          {text('tapToHear')}
        </ThemedText>
      )}
      {lesson.phrases.map((phrase) => {
        const { meaning, note } = explanation.phrases[phrase.id];
        return (
          <SpokenLine key={phrase.id} text={phrase.text} voice={voice}>
            <ThemedText>{meaning}</ThemedText>
            {note && (
              <ThemedText type="small" themeColor="textSecondary">
                {note}
              </ThemedText>
            )}
          </SpokenLine>
        );
      })}
    </>
  );
}

export function PatternPart({ lesson, explanation, voice }: LessonPartProps) {
  const { title, explanation: how, examples } = explanation.pattern;

  return (
    <>
      <ThemedText type="subtitle">{title}</ThemedText>
      <ThemedText>{how}</ThemedText>
      {lesson.pattern.map((example) => (
        <SpokenLine key={example.id} text={example.text} voice={voice}>
          <ThemedText themeColor="textSecondary">{examples[example.id]}</ThemedText>
        </SpokenLine>
      ))}
    </>
  );
}

export function PracticePart(props: LessonPartProps) {
  const text = useText();

  return (
    <>
      <ThemedText type="subtitle">{text('practice')}</ThemedText>
      <ThemedText themeColor="textSecondary">{text('practiceHint')}</ThemedText>
      {props.lesson.practice.map((exercise) => (
        <ExerciseCard key={exercise.id} exercise={exercise} {...props} />
      ))}
    </>
  );
}

export function MissionPart({ explanation }: LessonPartProps) {
  const text = useText();

  return (
    <>
      <ThemedText type="subtitle">{text('yourMission')}</ThemedText>
      <Card>
        <ThemedText>{explanation.mission}</ThemedText>
      </Card>
    </>
  );
}
