# Twarie

**Twarie** is Kikuyu for "let's talk". It's a free, open-source app for learning a language a few words a day, and later for practising with real people, privately, over Nostr.

No email, no subscription, no tracking.

> **Status: early.** The daily-words part is being built now. Nostr login and partner chats come next. Expect things to change.

## What it does

**Now**
- Shows a few French words each day. Tap a card to reveal the meaning.
- Plays each word out loud using your device's built-in speech.
- Remembers where you are, on your device.

**Planned**
1. **Daily practice that sticks:** example sentences, quick recall exercises, and spaced repetition (words come back after 1, 3, 7 and 14 days).
2. **Sign in with a Nostr key** instead of an email. Your progress is saved encrypted, so it follows you to other devices.
3. **Language partners and study groups:** find people by the languages they speak and are learning, then chat one-to-one or in groups, end-to-end encrypted with [Marmot](https://github.com/marmot-protocol/marmot) via [marmot-ts](https://github.com/marmot-protocol/marmot-ts). People using [White Noise](https://github.com/marmot-protocol) can join the same chats.
4. **Tips with Lightning:** send a few sats to someone who helped you learn.
5. **More languages:** Spanish and Italian after French.

## Why

Most language apps are paid, or free in exchange for your email and your data. Twarie is free and asks for neither. Your identity is a key you hold, and your conversations are end-to-end encrypted and not stored by any company.

Twarie is also a real-world test of marmot-ts in React Native, on phones and on the web. Problems found here are reported to marmot-ts.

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
