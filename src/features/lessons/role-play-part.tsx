import { useState } from 'react';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ThemedText } from '@/components/themed-text';
import { useText } from '@/features/languages/use-text';
import { speak } from '@/services/speech';

import type { LessonPartProps } from './lesson-parts';
import { SpokenLine } from './spoken-line';

/** Act out the scene: the app plays the other people, and you say your own lines from memory. */
export function RolePlayPart({ lesson, explanation, voice }: LessonPartProps) {
  const text = useText();
  const [role, setRole] = useState<string | null>(null);
  const [position, setPosition] = useState(0);
  const [showLine, setShowLine] = useState(false);

  const { scene } = lesson;
  // Undefined once the scene is over.
  const line = scene.at(position);
  const myLine = line?.speaker === role && !showLine ? line : null;

  /** Moves to a line, and reads it aloud if it belongs to someone else. */
  function goTo(next: number, myRole: string) {
    setPosition(next);
    setShowLine(false);
    const nextLine = scene[next];
    if (nextLine && nextLine.speaker !== myRole) speak(nextLine.text, voice);
  }

  function chooseRole(speaker: string) {
    setRole(speaker);
    goTo(0, speaker);
  }

  function checkLine(spoken: string) {
    setShowLine(true);
    speak(spoken, voice);
  }

  if (!role) {
    const speakers = [...new Set(scene.map(({ speaker }) => speaker))];
    return (
      <>
        <ThemedText type="subtitle">{text('rolePlay')}</ThemedText>
        <ThemedText>{text('chooseRole')}</ThemedText>
        {speakers.map((speaker) => (
          <Button key={speaker} title={speaker} onPress={() => chooseRole(speaker)} />
        ))}
        <ThemedText type="small" themeColor="textSecondary">
          {text('playTogether')}
        </ThemedText>
      </>
    );
  }

  // Your own line stays hidden until you have tried to say it.
  const spokenLines = scene.slice(0, myLine ? position : position + 1);

  return (
    <>
      <ThemedText type="subtitle">{text('rolePlay')}</ThemedText>
      {spokenLines.map(({ id, speaker, text: spoken }) => (
        <SpokenLine key={id} text={spoken} speaker={speaker} voice={voice}>
          <ThemedText themeColor="textSecondary">{explanation.scene[id]}</ThemedText>
        </SpokenLine>
      ))}

      {myLine && (
        <Card>
          <ThemedText type="smallBold">{text('yourTurn')}</ThemedText>
          <ThemedText>{explanation.scene[myLine.id]}</ThemedText>
          <Button title={text('checkLine')} onPress={() => checkLine(myLine.text)} primary />
        </Card>
      )}
      {line && !myLine && (
        <Button title={text('nextLine')} onPress={() => goTo(position + 1, role)} />
      )}
      {!line && (
        <>
          <ThemedText type="smallBold">{text('sceneFinished')}</ThemedText>
          <Button title={text('changeRole')} onPress={() => setRole(null)} />
        </>
      )}
    </>
  );
}
