import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import words from '@/content/fr/words.json';
import { getDueWords, type Reviews } from '@/features/review/schedule';
import { useReviews } from '@/features/review/use-reviews';
import { speak } from '@/services/speech';

export default function PracticeScreen() {
  const review = useReviews();

  // Blank for a moment while the saved schedule loads.
  if (!review) return <ThemedView style={styles.screen} />;

  return <PracticeRound reviews={review.reviews} record={review.record} />;
}

type PracticeRoundProps = {
  reviews: Reviews;
  record: (wordId: string, knew: boolean) => void;
};

function PracticeRound({ reviews, record }: PracticeRoundProps) {
  const router = useRouter();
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
            <ThemedText type="subtitle">{nothingDue ? 'All caught up!' : 'Done!'}</ThemedText>
            <ThemedText>
              {nothingDue
                ? 'No words to practise right now. Check again tomorrow.'
                : `You knew ${knownCount} of ${dueWords.length}. Words you forgot come back tomorrow.`}
            </ThemedText>
          </ThemedView>
          <Button title="Back to words" onPress={() => router.dismissTo('/')} primary />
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
          {index + 1} of {dueWords.length}
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="subtitle">{word.meaning}</ThemedText>
          {showAnswer ? (
            <>
              <ThemedText type="title">{word.word}</ThemedText>
              <ThemedText>{word.example}</ThemedText>
            </>
          ) : (
            <ThemedText themeColor="textSecondary">Try to remember it in French</ThemedText>
          )}
        </ThemedView>

        {showAnswer ? (
          <>
            <Button title="Listen" onPress={() => speak(word.word, 'fr-FR')} />
            <Button title="I forgot" onPress={() => answer(false)} />
            <Button title="I knew it" onPress={() => answer(true)} primary />
          </>
        ) : (
          <Button title="Show answer" onPress={() => setShowAnswer(true)} primary />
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
