/** Fills in the gaps: "{position} of {total}" becomes "2 of 5". */
export function fillText(text: string, values: Record<string, string | number> = {}) {
  return text.replace(/\{(\w+)\}/g, (gap, name) => String(values[name] ?? gap));
}
