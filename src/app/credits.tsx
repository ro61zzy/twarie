import { Linking } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import translations from '@/content/fr/words/en.json';
import words from '@/content/fr/words/words.json';
import { useText } from '@/features/languages/use-text';

/** Everyone who wrote or translated an example sentence we use. */
const authors = [
  ...new Set([...words, ...Object.values(translations)].map(({ source }) => source.author)),
].sort((a, b) => a.localeCompare(b));

export default function CreditsScreen() {
  const text = useText();

  return (
    <Screen>
      <ThemedText>{text('creditsLessons')}</ThemedText>
      <Button title={text('sourceCode')} onPress={() => Linking.openURL('https://github.com/ro61zzy/twarie')} />

      <ThemedText type="subtitle">Tatoeba</ThemedText>
      <ThemedText>{text('creditsSentences')}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {authors.join(', ')}
      </ThemedText>
      <Button title="Tatoeba" onPress={() => Linking.openURL('https://tatoeba.org/')} />
      <Button
        title="CC BY 2.0 FR"
        onPress={() => Linking.openURL('https://creativecommons.org/licenses/by/2.0/fr/')}
      />
    </Screen>
  );
}
