/** Days to wait after each correct answer in a row. */
const INTERVALS = [1, 3, 7, 14];

export type Review = {
  /** Position in INTERVALS. */
  step: number;
  /** The day the word comes back, as YYYY-MM-DD in the learner's own time zone. */
  dueOn: string;
};

/** Reviews found by word id. A word without one has never been practised. */
export type Reviews = Record<string, Review>;

/** Formats a date as YYYY-MM-DD, `daysLater` days on. These sort correctly as plain text. */
function toDay(date: Date, daysLater = 0) {
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate() + daysLater);
  const month = String(day.getMonth() + 1).padStart(2, '0');
  return `${day.getFullYear()}-${month}-${String(day.getDate()).padStart(2, '0')}`;
}

/** Works out when a word comes back. Forgetting it starts again from the first interval. */
export function scheduleReview(previous: Review | undefined, knew: boolean, now: Date): Review {
  const step = knew && previous ? Math.min(previous.step + 1, INTERVALS.length - 1) : 0;
  return { step, dueOn: toDay(now, INTERVALS[step]) };
}

/** Words to practise today: new ones, and any whose day has come or passed. */
export function getDueWords<Word extends { id: string }>(words: Word[], reviews: Reviews, now: Date) {
  const today = toDay(now);
  return words.filter(({ id }) => !reviews[id] || reviews[id].dueOn <= today);
}
