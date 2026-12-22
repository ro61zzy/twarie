import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  /** Makes the main action on a screen stand out. */
  primary?: boolean;
};

export function Button({ title, onPress, primary = false }: ButtonProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <ThemedView type={primary ? 'backgroundSelected' : 'backgroundElement'} style={styles.button}>
        <ThemedText>{title}</ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { padding: Spacing.three, borderRadius: Spacing.three, alignItems: 'center' },
});
