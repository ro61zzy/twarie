# Twarie

**Twarie** Free, open-source app for learning a language a few words a day, and later for practising with real people, privately, over Nostr.

No email, no subscription, no tracking.

## What it does

**Now**
- Shows a few French words each day. Tap a card to reveal the meaning.
- Plays each word out loud using your device's built-in speech.
- Remembers where you are, on your device.


## Built with

- [Expo](https://expo.dev) and React Native: one app for iOS, Android and the web (installable as a PWA)
- Expo Router, TypeScript
- `expo-speech` for pronunciation
- Lessons as plain JSON, one folder per language (`src/content/<language>/`)
- Planned: [marmot-ts](https://github.com/marmot-protocol/marmot-ts) and Nostr

## Run it locally

You need Node.js and npm.

```bash
git clone https://github.com/ro61zzy/twarie.git
cd twarie
npm install
npm run web      # open in the browser
npm start        # scan the QR code with Expo Go on your phone
```

## Project layout

```
src/
  app/          screens (Expo Router)
  features/     feature code, e.g. lessons
  services/     device helpers: speech, storage
  content/      lesson content as JSON, one folder per language
  components/   shared UI
```

## Lesson content

Lessons are written as JSON so anyone can add or fix a word. Content must be original or openly licensed, and sources are credited. Please don't copy from sites whose terms forbid it.

## Contributing

Issues and ideas are welcome, especially from people learning or teaching a language. Open an issue to discuss before larger changes.

## License

[MIT](./LICENSE)
