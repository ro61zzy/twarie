# Content

Words and sentences, one folder per language, named by its ISO 639-1 code (French is `fr`).

- The files in `words` are built by a script. Edit `scripts/word-lists` instead: see `scripts/README.md`.
  `words.json` has the words, and `en.json` what they mean. Other languages go next to `en.json`.
  This is only for French so far: the English and Swahili words were written for Twarie, so edit those directly.
- Do not add content with an unknown license or one that forbids commercial use.

## Lessons

Each lesson has a folder in `<language>/lessons`:

- `lesson.json` holds only the language being taught: the scene, phrases, pattern and practice.
- `en.json`, `sw.json` and so on explain it, one file per language the learner may already speak.

To explain a lesson in another language, copy an existing explanation, translate the text and keep
the ids. Then add it to the language's `course.ts` and run `npm test`, which lists anything missing or left over.
The format is described in `src/features/lessons/lesson.ts`.

For a language the app doesn't have yet, also translate the buttons: copy `app-text/en.json`, add it
to `app-text/index.ts`, and add the language's own name to `language-names.ts`.

Keep `"draft": true` until a fluent speaker has checked the file. Lessons must be original text.

The English and Swahili courses tell the same story, set in Kenya, so a translation of one often fits
the other. Their chapter titles are shared, in `kenya/chapters`.

## Credits

Example sentences and their translations come from [Tatoeba](https://tatoeba.org) and are used
under [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/). Each one keeps its author's
username and its number: sentence 466762 is at `https://tatoeba.org/sentences/show/466762`.
The Swahili translations of these sentences (`fr/words/sw.json`) were made for Twarie.
