import { getDueWords, scheduleReview, type Review } from './schedule';

const monday = new Date(2027, 0, 4, 9, 0);

describe('scheduleReview', () => {
  it('waits 1, 3, 7, then 14 days, and stays at 14', () => {
    const dueDays: string[] = [];
    let review: Review | undefined;
    for (let i = 0; i < 5; i++) {
      review = scheduleReview(review, true, monday);
      dueDays.push(review.dueOn);
    }
    expect(dueDays).toEqual(['2027-01-05', '2027-01-07', '2027-01-11', '2027-01-18', '2027-01-18']);
  });

  it('starts again from 1 day when you forget', () => {
    const forgotten = scheduleReview({ step: 3, dueOn: '2027-01-04' }, false, monday);
    expect(forgotten).toEqual({ step: 0, dueOn: '2027-01-05' });
    expect(scheduleReview(forgotten, true, monday).dueOn).toBe('2027-01-07');
  });

  it('counts calendar days, even late at night and across a new year', () => {
    const lateNewYearsEve = new Date(2026, 11, 31, 23, 59);
    expect(scheduleReview(undefined, true, lateNewYearsEve).dueOn).toBe('2027-01-01');
  });
});

describe('getDueWords', () => {
  const words = [{ id: 'new' }, { id: 'overdue' }, { id: 'today' }, { id: 'tomorrow' }];
  const reviews = {
    overdue: { step: 0, dueOn: '2026-12-30' },
    today: { step: 0, dueOn: '2027-01-04' },
    tomorrow: { step: 0, dueOn: '2027-01-05' },
  };

  it('returns new, overdue and due words, but not later ones', () => {
    expect(getDueWords(words, reviews, monday).map((word) => word.id)).toEqual(['new', 'overdue', 'today']);
  });

  it('brings a word back just after midnight on its day', () => {
    const justAfterMidnight = new Date(2027, 0, 5, 0, 1);
    expect(getDueWords(words, reviews, justAfterMidnight)).toHaveLength(4);
  });
});
