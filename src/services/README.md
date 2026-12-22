# Services

The only place that talks to outside libraries and networks: `nostr`, `marmot`, `lightning`, `speech` and `storage`.

- Each service exposes a few plain functions. The rest of the app does not import the libraries directly.
- Where web and phones differ, use Expo's file endings, for example `storage.web.ts` and `storage.ts`.
- Never log private keys or message contents.
