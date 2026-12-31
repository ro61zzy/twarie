import { matchVoice } from './match-voice';

describe('matchVoice', () => {
  it('accepts another accent of the same language', () => {
    expect(matchVoice(['fr-FR', 'en-US'], 'en-GB')).toBe(true);
  });

  it('understands the codes Android phones use', () => {
    expect(matchVoice(['swa_KEN'], 'sw-KE')).toBe(true);
    expect(matchVoice(['swh-TZ'], 'sw-KE')).toBe(true);
  });

  it('does not mistake Swedish for Swahili', () => {
    expect(matchVoice(['swe-SWE', 'sv-SE', 'en-GB'], 'sw-KE')).toBe(false);
  });
});
