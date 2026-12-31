import { Redirect } from 'expo-router';
import { Linking } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { languageNames } from '@/content/language-names';
import { resources } from '@/content/resources';
import { useCourse } from '@/features/languages/use-course';
import { useText } from '@/features/languages/use-text';

export default function ResourcesScreen() {
  const chosen = useCourse();
  const text = useText();

  if (chosen === null) return <Redirect href="/languages" />;
  // Blank for a moment while your languages load.
  if (!chosen) return <Screen />;

  return (
    <Screen>
      <ThemedText>{text('resourcesIntro')}</ThemedText>
      {(resources[chosen.learns] ?? []).map(({ name, url, kind, explainedIn }) => (
        <Card key={url}>
          <ThemedText type="smallBold">{name}</ThemedText>
          <ThemedText>{text(kind)}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {explainedIn
              ? text('explainedIn', {
                  languages: explainedIn.map((code) => languageNames[code] ?? code).join(', '),
                })
              : text('explainedInMany')}
          </ThemedText>
          <Button title={text('openSite')} onPress={() => Linking.openURL(url)} primary />
        </Card>
      ))}
    </Screen>
  );
}
