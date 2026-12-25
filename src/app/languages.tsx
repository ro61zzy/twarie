import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { appText } from '@/content/app-text';
import { courses } from '@/content/courses';
import { languageNames } from '@/content/language-names';
import { getLanguagesToLearn, getLanguagesToSpeak } from '@/features/languages/choices';
import { useLanguages } from '@/features/languages/languages-provider';

export default function LanguagesScreen() {
  const router = useRouter();
  const { chooseLanguages } = useLanguages();
  const [speaks, setSpeaks] = useState<string | null>(null);

  function choose(learns: string) {
    if (!speaks) return;
    chooseLanguages({ speaks, learns });
    router.dismissTo('/');
  }

  // We don't know which language to use yet, so the first question is asked in all of them.
  const texts = speaks ? [appText[speaks] ?? appText.en] : Object.values(appText);
  const options = speaks ? getLanguagesToLearn(courses, speaks) : getLanguagesToSpeak(courses);

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.content}>
        {texts.map((text) => (
          <ThemedText key={text.iSpeak} type="subtitle">
            {speaks ? text.iWantToLearn : text.iSpeak}
          </ThemedText>
        ))}

        {options.map((language) => (
          <Button
            key={language}
            title={languageNames[language] ?? language}
            onPress={() => (speaks ? choose(language) : setSpeaks(language))}
            primary
          />
        ))}

        {texts.map((text) => (
          <ThemedText key={text.moreLanguages} type="small" themeColor="textSecondary">
            {text.moreLanguages}
          </ThemedText>
        ))}

        {speaks && <Button title={texts[0].back} onPress={() => setSpeaks(null)} />}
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
});
