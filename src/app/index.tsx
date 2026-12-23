import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useDailyWords } from '@/features/lessons/use-daily-words';
import { speak } from '@/services/speech';

export default function TodayScreen() {
  const router = useRouter();
  const lesson = useDailyWords();
  const [showMeaning, setShowMeaning] = useState(false);

  // Blank for a moment while your progress loads.
  if (!lesson) return <ThemedView style={styles.screen} />;

  const { word, position, total, markSeen, next } = lesson;

  if (!word) {
    return (
      <ThemedView style={styles.screen}>
        <SafeAreaView style={styles.content}>
          <ThemedText type="subtitle">No new words left</ThemedText>
          <ThemedText>You have seen them all. Keep practising so they stick.</ThemedText>
          <Button title="Practice" onPress={() => router.push('/practice')} primary />
        </SafeAreaView>
      </ThemedView>
    );
  }

  const wordId = word.id;

  function toggleMeaning() {
    markSeen(wordId);
    setShowMeaning(!showMeaning);
  }

  function showNext() {
    next();
    setShowMeaning(false);
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.content}>
        <ThemedText themeColor="textSecondary">
          New word {position} of {total}
        </ThemedText>

        <Pressable accessibilityRole="button" onPress={toggleMeaning}>
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="title">{word.word}</ThemedText>
            <ThemedText>{word.example}</ThemedText>
            {showMeaning ? (
              <>
                <ThemedText type="subtitle">{word.meaning}</ThemedText>
                <ThemedText themeColor="textSecondary">{word.translation}</ThemedText>
              </>
            ) : (
              <ThemedText themeColor="textSecondary">Tap to see the meaning</ThemedText>
            )}
          </ThemedView>
        </Pressable>

        <Button title="Listen" onPress={() => speak(word.word, 'fr-FR')} />
        <Button title="Next word" onPress={showNext} primary />
        <Button title="Practice" onPress={() => router.push('/practice')} />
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
