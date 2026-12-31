import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ListenButton } from '@/components/listen-button';
import { Reading } from '@/components/reading';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCourse, type ChosenCourse } from '@/features/languages/use-course';
import { useText } from '@/features/languages/use-text';
import { useSeenWords } from '@/features/lessons/use-seen-words';
import { explainWords } from '@/features/lessons/words';
import { getDueWords, type Reviews } from '@/features/review/schedule';
import { useReviews } from '@/features/review/use-reviews';

export default function PracticeScreen() {
  const chosen = useCourse();

  if (chosen === null) return <Redirect href="/languages" />;
  // Blank for a moment while your languages load.
  if (!chosen) return <ThemedView style={styles.screen} />;

  return <Practice {...chosen} />;
}

function Practice({ speaks, learns, course }: ChosenCourse) {
  const seenWords = useSeenWords(learns);
  const review = useReviews(learns);

  // Blank for a moment while your progress loads.
  if (!seenWords || !review) return <ThemedView style={styles.screen} />;

  const words = explainWords(course.words, course.wordTexts[speaks]);
  return (
    <PracticeRound
      words={words.filter(({ id }) => seenWords.seen[id])}
      reviews={review.reviews}
      record={review.record}
      voice={course.voice}
    />
  );
}

type PracticeRoundProps = {
  words: ReturnType<typeof explainWords>;
  reviews: Reviews;
  record: (wordId: string, knew: boolean) => void;
  voice: string;
};

function PracticeRound({ words, reviews, record, voice }: PracticeRoundProps) {
  const router = useRouter();
  const text = useText();
  // Picked once at the start, so the list doesn't shrink while you answer.
  const [dueWords] = useState(() => getDueWords(words, reviews, new Date()));
  const [index, setIndex] = useState(0);
  const [knownCount, setKnownCount] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (index >= dueWords.length) {
    const nothingDue = dueWords.length === 0;
    return (
      <ThemedView style={styles.screen}>
        <SafeAreaView style={styles.content}>
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="subtitle">{text(nothingDue ? 'allCaughtUp' : 'done')}</ThemedText>
            <ThemedText>
              {nothingDue
                ? text('nothingToPractise')
                : text('practiceResult', { known: knownCount, total: dueWords.length })}
            </ThemedText>
          </ThemedView>
          <Button title={text('backToJourney')} onPress={() => router.dismissTo('/')} primary />
        </SafeAreaView>
      </ThemedView>
    );
  }

  const word = dueWords[index];

  function answer(knew: boolean) {
    record(word.id, knew);
    if (knew) setKnownCount(knownCount + 1);
    setShowAnswer(false);
    setIndex(index + 1);
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.content}>
        <ThemedText themeColor="textSecondary">
          {text('practicePosition', { position: index + 1, total: dueWords.length })}
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="subtitle">{word.meaning}</ThemedText>
          {showAnswer ? (
            <>
              <ThemedText type="title">{word.word}</ThemedText>
              <Reading>{word.reading}</Reading>
              <ThemedText>{word.example}</ThemedText>
              <Reading>{word.exampleReading}</Reading>
            </>
          ) : (
            <ThemedText themeColor="textSecondary">{text('tryToRemember')}</ThemedText>
          )}
        </ThemedView>

        {showAnswer ? (
          <>
            <ListenButton say={word.word} voice={voice} />
            <Button title={text('iForgot')} onPress={() => answer(false)} />
            <Button title={text('iKnewIt')} onPress={() => answer(true)} primary />
          </>
        ) : (
          <Button title={text('showAnswer')} onPress={() => setShowAnswer(true)} primary />
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center' },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    justifyContent: 'center',
    padding: Spacing.four,
    gap: Spacing.three,
  },
  card: { padding: Spacing.four, borderRadius: Spacing.three, gap: Spacing.three },
});
