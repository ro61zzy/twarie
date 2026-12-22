import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import words from '@/content/fr/words.json';
import { speak } from '@/services/speech';

export default function TodayScreen() {
  const [index, setIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const word = words[index];

  function next() {
    setIndex((index + 1) % words.length);
    setShowMeaning(false);
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.content}>
        <ThemedText themeColor="textSecondary">
          Word {index + 1} of {words.length}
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

        <Pressable accessibilityRole="button" onPress={() => speak(word.word, 'fr-FR')}>
          <ThemedView type="backgroundElement" style={styles.button}>
            <ThemedText>Listen</ThemedText>
          </ThemedView>
        </Pressable>

        <Pressable accessibilityRole="button" onPress={next}>
          <ThemedView type="backgroundSelected" style={styles.button}>
            <ThemedText>Next word</ThemedText>
          </ThemedView>
        </Pressable>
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
  button: { padding: Spacing.three, borderRadius: Spacing.three, alignItems: 'center' },
});
