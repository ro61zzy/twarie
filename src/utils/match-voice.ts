/** Some Android phones use three-letter codes. */
const LONG_CODES: Record<string, string[]> = { en: ['eng'], fr: ['fra', 'fre'], sw: ['swa', 'swh'], zh: ['zho', 'cmn'] };

/** Whether any voice can read `language`. Any accent will do, so `en-GB` matches `en-US`. */
export function matchVoice(voiceLanguages: string[], language: string) {
  const getCode = (tag: string) => tag.toLowerCase().split(/[-_]/)[0];
  const code = getCode(language);
  const accepted = [code, ...(LONG_CODES[code] ?? [])];
  return voiceLanguages.some((voice) => accepted.includes(getCode(voice)));
}
