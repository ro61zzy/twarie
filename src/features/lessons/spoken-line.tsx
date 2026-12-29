import type { PropsWithChildren } from 'react';
import { Pressable } from 'react-native';

import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { speak } from '@/services/speech';

type SpokenLineProps = PropsWithChildren<{ text: string; voice: string; speaker?: string }>;

/** Text in the language being learned. Tap it to hear it. Explanations go inside. */
export function SpokenLine({ text, voice, speaker, children }: SpokenLineProps) {
  return (
    <Pressable accessibilityRole="button" onPress={() => speak(text, voice)}>
      <Card>
        {speaker && (
          <ThemedText type="small" themeColor="textSecondary">
            {speaker}
          </ThemedText>
        )}
        <ThemedText type="smallBold" style={{ fontSize: 20, lineHeight: 28 }}>
          {text}
        </ThemedText>
        {children}
      </Card>
    </Pressable>
  );
}
