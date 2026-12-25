import { fillText } from './fill-text';

describe('fillText', () => {
  it('fills each gap by name', () => {
    expect(fillText('{position} of {total}', { position: 2, total: 5 })).toBe('2 of 5');
  });

  it('keeps 0, and leaves a gap it has no value for', () => {
    expect(fillText('{known} of {total}', { known: 0 })).toBe('0 of {total}');
  });
});
