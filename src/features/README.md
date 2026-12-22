# Features

One folder per part of the app, such as `lessons`, `review`, `profile`, `chat` and `zaps`.
Each holds the components, hooks and logic that only that feature uses.

- Screens live in `src/app` and stay thin: they put features together.
- Anything used by several features goes in `src/components` or `src/hooks`.
- Features reach Nostr, Marmot, Lightning and storage through `src/services`.
