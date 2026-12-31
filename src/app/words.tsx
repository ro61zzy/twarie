import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ListenButton } from '@/components/listen-button';
import { NoVoiceNotice } from '@/components/no-voice-notice';
import { Reading } from '@/components/reading';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCourse, type ChosenCourse } from '@/features/languages/use-course';
import { useText } from '@/features/languages/use-text';
import { useDailyWords } from '@/features/lessons/use-daily-words';
import { explainWords } from '@/features/lessons/words';

export default function WordsScreen() {
  const chosen = useCourse();

  if (chosen === null) return <Redirect href="/languages" />;
  // Blank for a moment while your languages load.
  if (!chosen) return <ThemedView style={styles.screen} />;

  return <DailyWords {...chosen} />;
}

function DailyWords({ speaks, learns, course }: ChosenCourse) {
  const router = useRouter();
  const text = useText();
  const lesson = useDailyWords(learns, explainWords(course.words, course.wordTexts[speaks]));
  const [showMeaning, setShowMeaning] = useState(false);

  // Blank for a moment while your progress loads.
  if (!lesson) return <ThemedView style={styles.screen} />;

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
            <Reading>{word.reading}</Reading>
            <ThemedText>{word.example}</ThemedText>
            <Reading>{word.exampleReading}</Reading>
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

        <NoVoiceNotice voice={course.voice} />
        <ListenButton say={word.word} voice={course.voice} />
        <Button title={text('nextWord')} onPress={showNext} primary />
        <Button title={text('practice')} onPress={() => router.push('/practice')} />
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
