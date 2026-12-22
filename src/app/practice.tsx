import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import words from '@/content/fr/words.json';
import { useAnswers } from '@/features/review/use-answers';
import { speak } from '@/services/speech';

export default function PracticeScreen() {
  const router = useRouter();
  const review = useAnswers();
  const [index, setIndex] = useState(0);
  const [knownCount, setKnownCount] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Blank for a moment while the saved answers load.
  if (!review) return <ThemedView style={styles.screen} />;

  function restart() {
    setIndex(0);
    setKnownCount(0);
  }

  if (index >= words.length) {
    return (
      <ThemedView style={styles.screen}>
        <SafeAreaView style={styles.content}>
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="subtitle">Done!</ThemedText>
            <ThemedText>
              You knew {knownCount} of {words.length} words.
            </ThemedText>
          </ThemedView>
          <Button title="Practice again" onPress={restart} />
          <Button title="Back to words" onPress={() => router.dismissTo('/')} primary />
        </SafeAreaView>
      </ThemedView>
    );
  }

  const word = words[index];
  const { record } = review;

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
          {index + 1} of {words.length}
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
