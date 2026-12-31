import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { LanguagesProvider } from '@/features/languages/languages-provider';
import { useText } from '@/features/languages/use-text';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <LanguagesProvider>
        <Screens />
      </LanguagesProvider>
    </ThemeProvider>
  );
}

function Screens() {
  const text = useText();

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Twarie' }} />
      <Stack.Screen name="languages" options={{ title: 'Twarie' }} />
      <Stack.Screen name="words" options={{ title: text('todaysWords') }} />
      <Stack.Screen name="lesson/[id]" options={{ title: '' }} />
      <Stack.Screen name="practice" options={{ title: text('practice') }} />
      <Stack.Screen name="resources" options={{ title: text('resources') }} />
      <Stack.Screen name="settings" options={{ title: text('settings') }} />
      <Stack.Screen name="credits" options={{ title: text('credits') }} />
    </Stack>
  );
}
