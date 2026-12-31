import { ThemedText } from '@/components/themed-text';

/** How to pronounce the text above it, such as pinyin. Shows nothing when there is no need. */
export function Reading({ children }: { children?: string }) {
  if (!children) return null;
  return <ThemedText style={{ fontStyle: 'italic' }}>{children}</ThemedText>;
}
