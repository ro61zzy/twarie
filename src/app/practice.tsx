import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import words from '@/content/fr/words.json';
import { useText } from '@/features/languages/use-text';
import type { SeenWords } from '@/features/lessons/daily-words';
import { useSeenWords } from '@/features/lessons/use-seen-words';
import { getDueWords, type Reviews } from '@/features/review/schedule';
import { useReviews } from '@/features/review/use-reviews';
import { speak } from '@/services/speech';

export default function PracticeScreen() {
  const seenWords = useSeenWords();
  const review = useReviews();

  // Blank for a moment while your progress loads.
  if (!seenWords || !review) return <ThemedView style={styles.screen} />;

  return (
    <PracticeRound seen={seenWords.seen} reviews={review.reviews} record={review.record} />
  );
}

type PracticeRoundProps = {
  seen: SeenWords;
  reviews: Reviews;
  record: (wordId: string, knew: boolean) => void;
};

function PracticeRound({ seen, reviews, record }: PracticeRoundProps) {
  const router = useRouter();
  const text = useText();
  // Picked once at the start, so the list doesn't shrink while you answer.
  const [dueWords] = useState(() => {
    const seenWords = words.filter((word) => seen[word.id]);
    return getDueWords(seenWords, reviews, new Date());
  });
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
              <ThemedText>{word.example}</ThemedText>
            </>
          ) : (
            <ThemedText themeColor="textSecondary">{text('tryToRemember')}</ThemedText>
          )}
        </ThemedView>

        {showAnswer ? (
          <>
            <Button title={text('listen')} onPress={() => speak(word.word, 'fr-FR')} />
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
