import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ListenButton } from '@/components/listen-button';
import { Reading } from '@/components/reading';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useText } from '@/features/languages/use-text';
import { useCanSpeak } from '@/hooks/use-can-speak';
import { speak } from '@/services/speech';

import { fillGap, isSameOrder, joinWords, shuffleWords } from './exercises';
import type { Exercise, Explanation, Lesson } from './lesson';

type CardProps<Type extends Exercise['type']> = {
  exercise: Extract<Exercise, { type: Type }>;
  lesson: Lesson;
  explanation: Explanation;
  voice: string;
};

/** Shows the right card for an exercise. */
export function ExerciseCard({ exercise, ...rest }: CardProps<Exercise['type']>) {
  switch (exercise.type) {
    case 'listen':
      return <ListenCard exercise={exercise} {...rest} />;
    case 'order':
      return <OrderCard exercise={exercise} {...rest} />;
    case 'fill':
      return <FillCard exercise={exercise} {...rest} />;
    case 'say':
      return <SayCard exercise={exercise} {...rest} />;
  }
}

function getPhrase(lesson: Lesson, id: string) {
  return lesson.phrases.find((phrase) => phrase.id === id) ?? { text: '', reading: undefined };
}

/** A word with how to pronounce it, when it needs that. */
function getLabel(lesson: Lesson, word: string) {
  const reading = lesson.readings?.[word];
  return reading ? `${word} ${reading}` : word;
}

function ListenCard({ exercise, lesson, explanation, voice }: CardProps<'listen'>) {
  const text = useText();
  const { text: phrase, reading } = getPhrase(lesson, exercise.phrase);
  const canSpeak = useCanSpeak(voice);

  return (
    <Card>
      <ThemedText type="smallBold">
        {text(canSpeak ? 'listenAndChoose' : 'chooseMeaning')}
      </ThemedText>
      {/* Without a voice, read the phrase instead of hearing it. */}
      {!canSpeak && (
        <>
          <ThemedText style={styles.sentence}>{phrase}</ThemedText>
          <Reading>{reading}</Reading>
        </>
      )}
      <ListenButton say={phrase} voice={voice} primary />
      <Options
        options={exercise.options.map((id) => ({ id, label: explanation.phrases[id].meaning }))}
        answer={exercise.phrase}
        solution={reading ? `${phrase} ${reading}` : phrase}
      />
    </Card>
  );
}

function FillCard({ exercise, lesson, explanation, voice }: CardProps<'fill'>) {
  const text = useText();
  const solution = fillGap(exercise.text, exercise.answer);

  return (
    <Card>
      <ThemedText type="smallBold">{text('fillTheGap')}</ThemedText>
      <ThemedText themeColor="textSecondary">{explanation.practice[exercise.id]}</ThemedText>
      <ThemedText style={styles.sentence}>{exercise.text}</ThemedText>
      <Reading>{exercise.reading}</Reading>
      <Options
        options={exercise.options.map((option) => ({ id: option, label: getLabel(lesson, option) }))}
        answer={exercise.answer}
        solution={solution}
        onRight={() => speak(solution, voice)}
      />
    </Card>
  );
}

type OptionsProps = {
  options: { id: string; label: string }[];
  answer: string;
  /** Shown once you choose the right option. */
  solution: string;
  onRight?: () => void;
};

/** Choices you can try as often as you like. */
function Options({ options, answer, solution, onRight }: OptionsProps) {
  const [chosen, setChosen] = useState<string | null>(null);

  function choose(id: string) {
    setChosen(id);
    if (id === answer) onRight?.();
  }

  return (
    <>
      {options.map(({ id, label }) => {
        const mark = id === chosen ? (id === answer ? '✓ ' : '✗ ') : '';
        return <Button key={id} title={mark + label} onPress={() => choose(id)} primary />;
      })}
      {chosen && <Result right={chosen === answer} solution={solution} />}
    </>
  );
}

function OrderCard({ exercise, lesson, explanation, voice }: CardProps<'order'>) {
  const text = useText();
  const [shuffled] = useState(() => shuffleWords(exercise.words));
  // Positions in `shuffled`, because the same word can appear twice.
  const [picked, setPicked] = useState<number[]>([]);

  const answer = picked.map((position) => shuffled[position]);
  const isFull = picked.length === shuffled.length;
  const isRight = isSameOrder(answer, exercise.words);
  const solution = joinWords(exercise.words);

  function pick(position: number) {
    const updated = [...picked, position];
    setPicked(updated);
    const updatedAnswer = updated.map((index) => shuffled[index]);
    if (isSameOrder(updatedAnswer, exercise.words)) speak(solution, voice);
  }

  return (
    <Card>
      <ThemedText type="smallBold">{text('putInOrder')}</ThemedText>
      <ThemedText themeColor="textSecondary">{explanation.practice[exercise.id]}</ThemedText>
      <ThemedText style={styles.sentence}>{joinWords(answer) || '…'}</ThemedText>
      <Reading>{answer.map((word) => lesson.readings?.[word] ?? '').join(' ').trim()}</Reading>
      <View style={styles.words}>
        {shuffled.map(
          (word, position) =>
            !picked.includes(position) && (
              <Button key={position} title={getLabel(lesson, word)} onPress={() => pick(position)} primary />
            ),
        )}
      </View>
      {isFull && <Result right={isRight} solution={solution} />}
      {picked.length > 0 && !isRight && (
        <Button title={text('undo')} onPress={() => setPicked(picked.slice(0, -1))} primary />
      )}
    </Card>
  );
}

function SayCard({ exercise, lesson, explanation, voice }: CardProps<'say'>) {
  const text = useText();
  const [said, setSaid] = useState(false);
  const { text: phrase, reading } = getPhrase(lesson, exercise.phrase);

  return (
    <Card>
      <ThemedText type="smallBold">{text('sayItAloud')}</ThemedText>
      <ThemedText style={styles.sentence}>{phrase}</ThemedText>
      <Reading>{reading}</Reading>
      <ThemedText themeColor="textSecondary">
        {explanation.phrases[exercise.phrase].meaning}
      </ThemedText>
      <ListenButton say={phrase} voice={voice} primary />
      <Button
        title={(said ? '✓ ' : '') + text('iSaidIt')}
        onPress={() => setSaid(!said)}
        primary
      />
    </Card>
  );
}

function Result({ right, solution }: { right: boolean; solution: string }) {
  const text = useText();
  return <ThemedText>{right ? `${text('right')} ${solution}` : text('tryAgain')}</ThemedText>;
}

const styles = StyleSheet.create({
  sentence: { fontSize: 20, lineHeight: 28 },
  words: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
});
