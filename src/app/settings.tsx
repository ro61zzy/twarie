import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useText } from '@/features/languages/use-text';
import { useWordsPerDay } from '@/features/lessons/use-words-per-day';

const WORD_CHOICES = [3, 5, 10, 15];

const mark = (chosen: boolean, title: string) => (chosen ? `✓ ${title}` : title);

export default function SettingsScreen() {
  const router = useRouter();
  const text = useText();
  const { wordsPerDay, chooseWordsPerDay } = useWordsPerDay();

  return (
    <Screen>
      <ThemedText type="subtitle">{text('wordsPerDay')}</ThemedText>
      {WORD_CHOICES.map((count) => (
        <Button
          key={count}
          title={mark(count === wordsPerDay, String(count))}
          onPress={() => chooseWordsPerDay(count)}
        />
      ))}

      <Button title={text('languages')} onPress={() => router.push('/languages')} />
      <Button title={text('credits')} onPress={() => router.push('/credits')} />
    </Screen>
  );
}
