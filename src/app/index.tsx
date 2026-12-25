import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useDailyWords } from '@/features/lessons/use-daily-words';
import { useLanguages } from '@/features/languages/languages-provider';
import { useText } from '@/features/languages/use-text';
import { speak } from '@/services/speech';

export default function TodayScreen() {
  const router = useRouter();
  const text = useText();
  const { languages } = useLanguages();
  const lesson = useDailyWords();
  const [showMeaning, setShowMeaning] = useState(false);

  if (languages === null) return <Redirect href="/languages" />;

  // Blank for a moment while your progress loads.
  if (!languages || !lesson) return <ThemedView style={styles.screen} />;

  const { word, position, total, markSeen, next } = lesson;

  if (!word) {
    return (
      <ThemedView style={styles.screen}>
        <SafeAreaView style={styles.content}>
          <ThemedText type="subtitle">{text('noNewWords')}</ThemedText>
          <ThemedText>{text('seenAllWords')}</ThemedText>
          <Button title={text('practice')} onPress={() => router.push('/practice')} primary />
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
          {text('newWord', { position, total })}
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
              <ThemedText themeColor="textSecondary">{text('tapForMeaning')}</ThemedText>
            )}
          </ThemedView>
        </Pressable>

        <Button title={text('listen')} onPress={() => speak(word.word, 'fr-FR')} />
        <Button title={text('nextWord')} onPress={showNext} primary />
        <Button title={text('practice')} onPress={() => router.push('/practice')} />
        <Button title={text('languages')} onPress={() => router.push('/languages')} />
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
