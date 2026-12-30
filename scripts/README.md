# Word import

Builds the files in `src/content/<language>/words` from a word list and real example sentences from
[Tatoeba](https://tatoeba.org). Needs macOS or Linux (it uses `bzcat`).

1. Write `scripts/word-lists/<language>.json`, in the order the words should be taught:
   `{ "word": "le pain", "meaning": "bread", "forms": ["pain"] }`.
   `forms` are the spellings to look for in sentences. Leave it out to search for the word itself.
2. See sentences for each word: `npm run import-words -- fr --candidates`.
   The first run downloads about 50 MB into `.content-cache`, which Git ignores.
3. Add your choice to each word as `"example": [sentence id, translation id]`.
4. Build the file: `npm run import-words -- fr`.

Ask a fluent speaker to check the words and sentences before you commit them.

For a language not set up yet, add its Tatoeba code to `TATOEBA_CODES` in `import-words.mjs`.
Word frequencies, used only to prefer simple sentences, come from
[FrequencyWords](https://github.com/hermitdave/FrequencyWords).
