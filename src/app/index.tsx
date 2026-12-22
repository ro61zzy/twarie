import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCurrentWord } from '@/features/lessons/use-current-word';
import { speak } from '@/services/speech';

export default function TodayScreen() {
  const router = useRouter();
  const lesson = useCurrentWord();
  const [showMeaning, setShowMeaning] = useState(false);

  // Blank for a moment while the saved word loads.
  if (!lesson) return <ThemedView style={styles.screen} />;

  const { word, position, total, next } = lesson;

  function showNext() {
    next();
    setShowMeaning(false);
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.content}>
        <ThemedText themeColor="textSecondary">
          Word {position} of {total}
        </ThemedText>

        <Pressable accessibilityRole="button" onPress={() => setShowMeaning(!showMeaning)}>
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
