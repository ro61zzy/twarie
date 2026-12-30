// Builds the files in src/content/<language>/words from a hand-checked word list plus example
// sentences from Tatoeba. See scripts/README.md for how to use it.

import { spawn } from 'node:child_process';
import { createWriteStream, existsSync } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { createInterface } from 'node:readline';
import { pipeline } from 'node:stream/promises';

/** Tatoeba names languages with three letters. */
const TATOEBA_CODES = { fr: 'fra', es: 'spa', it: 'ita' };

const [language, flag] = process.argv.slice(2);
const code = TATOEBA_CODES[language];
if (!code) {
  const known = Object.keys(TATOEBA_CODES).join(', ');
  console.error(`Usage: npm run import-words -- <${known}> [--candidates]`);
  process.exit(1);
}

const CANDIDATES_SHOWN = 6;
const CACHE = '.content-cache';
const TATOEBA = 'https://downloads.tatoeba.org/exports/per_language';
const FREQUENCY = 'https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018';

/** Downloads a file once and returns its path. Delete .content-cache to get fresh data. */
async function download(url, path) {
  if (existsSync(path)) return path;
  console.error(`Downloading ${url}`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  await mkdir(dirname(path), { recursive: true });
  // Renamed only when complete, so a broken download is never mistaken for a good one.
  await pipeline(response.body, createWriteStream(`${path}.part`));
  await rename(`${path}.part`, path);
  return path;
}

/** Reads a compressed Tatoeba file one row at a time, so big files don't fill the memory. */
async function* readRows(path) {
  const unzip = spawn('bzcat', [path], { stdio: ['ignore', 'pipe', 'inherit'] });
  const exit = new Promise((resolve, reject) => unzip.on('error', reject).on('close', resolve));
  for await (const line of createInterface({ input: unzip.stdout })) yield line.split('\t');
  if ((await exit) !== 0) throw new Error(`Could not read ${path}`);
}

/** "J'ai faim." becomes " j' ai faim ", so whole words can be found with includes(). */
function normalize(text) {
  const words = text.toLowerCase().replaceAll('’', "'").match(/\p{L}+'?/gu) ?? [];
  return ` ${words.join(' ')} `;
}

/** Lower is better: about four words long, using only common words. */
function difficulty(text, ranks) {
  const words = normalize(text).trim().split(' ');
  const rarest = Math.max(...words.map((word) => ranks.get(word) ?? 100_000));
  return Math.abs(words.length - 4) + Math.log2(rarest + 100);
}

function isUsable(text) {
  const wordCount = normalize(text).trim().split(' ').length;
  const hasName = /\s\p{Lu}/u.test(text);
  return wordCount >= 2 && wordCount <= 7 && /^\p{Lu}[^"«»()\d]*[.!?]$/u.test(text) && !hasName;
}

function toId(word) {
  const plain = word.normalize('NFD').replace(/\p{M}/gu, '').replaceAll('œ', 'oe');
  return plain.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
}

const files = {
  frequency: await download(`${FREQUENCY}/${language}/${language}_50k.txt`, `${CACHE}/${language}/frequency.txt`),
  sentences: await download(`${TATOEBA}/${code}/${code}_sentences_detailed.tsv.bz2`, `${CACHE}/${language}/sentences.tsv.bz2`),
  links: await download(`${TATOEBA}/${code}/${code}-eng_links.tsv.bz2`, `${CACHE}/${language}/links.tsv.bz2`),
  english: await download(`${TATOEBA}/eng/eng_sentences_detailed.tsv.bz2`, `${CACHE}/shared/english.tsv.bz2`),
};

const list = JSON.parse(await readFile(`scripts/word-lists/${language}.json`, 'utf8'));
const frequency = await readFile(files.frequency, 'utf8');
const ranks = new Map(frequency.split('\n').map((line, index) => [line.split(' ')[0], index]));

const entries = list.map((item) => ({
  ...item,
  patterns: (item.forms ?? [item.word]).map(normalize),
  candidates: [],
}));

const pinned = new Set(list.flatMap((item) => (item.example ? [item.example[0]] : [])));
const sentences = new Map();
for await (const [id, , text, author] of readRows(files.sentences)) {
  if (pinned.has(Number(id)) || isUsable(text)) sentences.set(Number(id), { text, author });
}

const links = new Map();
const wantedEnglish = new Set();
for await (const [from, to] of readRows(files.links)) {
  const id = Number(from);
  if (!sentences.has(id)) continue;
  links.set(id, [...(links.get(id) ?? []), Number(to)]);
  wantedEnglish.add(Number(to));
}

const english = new Map();
for await (const [id, , text, author] of readRows(files.english)) {
  if (wantedEnglish.has(Number(id))) english.set(Number(id), { text, author });
}

for (const [id, { text }] of sentences) {
  const translations = (links.get(id) ?? []).filter((englishId) => english.has(englishId));
  if (translations.length === 0) continue;
  const normalized = normalize(text);
  for (const entry of entries) {
    if (entry.patterns.some((pattern) => normalized.includes(pattern))) {
      entry.candidates.push({ id, translations, score: difficulty(text, ranks) });
    }
  }
}
for (const entry of entries) entry.candidates.sort((a, b) => a.score - b.score);

if (flag === '--candidates') {
  for (const { word, meaning, candidates } of entries) {
    console.log(`\n${word} (${meaning})`);
    for (const { id, translations } of candidates.slice(0, CANDIDATES_SHOWN)) {
      const options = translations.slice(0, 4).map((to) => `${to} ${english.get(to).text}`);
      console.log(`  ${id} ${sentences.get(id).text}  =>  ${options.join('  /  ')}`);
    }
  }
  process.exit();
}

const words = entries.map(({ word, meaning, example }) => {
  const [sentenceId, translationId] = example ?? [];
  const sentence = sentences.get(sentenceId);
  const translation = english.get(translationId);
  if (!sentence || !translation || !links.get(sentenceId)?.includes(translationId)) {
    throw new Error(`"${word}" needs an example. Pick one with --candidates.`);
  }
  return {
    id: toId(word),
    word,
    meaning,
    example: { text: sentence.text, source: { id: sentenceId, author: sentence.author } },
    translation: { text: translation.text, source: { id: translationId, author: translation.author } },
  };
});

const ids = new Set(words.map(({ id }) => id));
if (ids.size !== words.length) throw new Error('Two words have the same id.');

// The language being taught and its English explanation go in separate files, so that
// explanations in other languages can sit next to the English one.
const taught = words.map(({ id, word, example }) => ({
  id,
  word,
  example: example.text,
  source: example.source,
}));
const explained = words.map(({ id, meaning, translation }) => [
  id,
  { meaning, translation: translation.text, source: translation.source },
]);

const folder = `src/content/${language}/words`;
const toJson = (data) => `${JSON.stringify(data, null, 2)}\n`;
await mkdir(folder, { recursive: true });
await writeFile(`${folder}/words.json`, toJson(taught));
await writeFile(`${folder}/en.json`, toJson(Object.fromEntries(explained)));
console.log(`Wrote ${words.length} words to ${folder}`);
