import { ThemedText } from '@/components/themed-text';
import { useText } from '@/features/languages/use-text';
import { useCanSpeak } from '@/hooks/use-can-speak';

/** Says so when the device has no voice for the language being learned. */
export function NoVoiceNotice({ voice }: { voice: string }) {
  const text = useText();
  if (useCanSpeak(voice)) return null;
  return (
    <ThemedText type="small" themeColor="textSecondary">
      {text('noVoice')}
    </ThemedText>
  );
}
