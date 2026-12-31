import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useText } from '@/features/languages/use-text';
import { useWordsPerDay } from '@/features/lessons/use-words-per-day';
import { useReminder } from '@/features/reminder/use-reminder';
import { canRemind } from '@/services/notifications';

const WORD_CHOICES = [3, 5, 10, 15];
const REMINDER_HOURS = [7, 13, 20];

const mark = (chosen: boolean, title: string) => (chosen ? `✓ ${title}` : title);

export default function SettingsScreen() {
  const router = useRouter();
  const text = useText();
  const { wordsPerDay, chooseWordsPerDay } = useWordsPerDay();
  const { hour, chooseHour, failed } = useReminder();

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

      <ThemedText type="subtitle">{text('reminder')}</ThemedText>
      {canRemind ? (
        <>
          <ThemedText type="small" themeColor="textSecondary">
            {text('reminderPrivacy')}
          </ThemedText>
          <Button title={mark(hour === null, text('reminderOff'))} onPress={() => chooseHour(null)} />
          {REMINDER_HOURS.map((choice) => (
            <Button
              key={choice}
              title={mark(choice === hour, `${String(choice).padStart(2, '0')}:00`)}
              onPress={() => chooseHour(choice)}
            />
          ))}
          {failed && <ThemedText>{text('reminderFailed')}</ThemedText>}
        </>
      ) : (
        <ThemedText themeColor="textSecondary">{text('reminderPhoneOnly')}</ThemedText>
      )}

      <Button title={text('languages')} onPress={() => router.push('/languages')} />
      <Button title={text('credits')} onPress={() => router.push('/credits')} />
    </Screen>
  );
}
