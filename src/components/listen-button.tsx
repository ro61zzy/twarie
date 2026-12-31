import { Button } from '@/components/button';
import { useText } from '@/features/languages/use-text';
import { useCanSpeak } from '@/hooks/use-can-speak';
import { speak } from '@/services/speech';

type ListenButtonProps = { say: string; voice: string; primary?: boolean };

/** Reads text aloud. Hidden when the device has no voice for the language. */
export function ListenButton({ say, voice, primary }: ListenButtonProps) {
  const text = useText();
  if (!useCanSpeak(voice)) return null;
  return <Button title={text('listen')} onPress={() => speak(say, voice)} primary={primary} />;
}
