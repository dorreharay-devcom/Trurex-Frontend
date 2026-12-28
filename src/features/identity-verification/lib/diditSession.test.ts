import { describe, expect, it } from 'vitest';
import { toDiditSession } from '~/features/identity-verification/lib/diditSession';

describe('toDiditSession', () => {
  it('maps the edge function payload', () => {
    expect(
      toDiditSession({
        session_token: ' tok_123 ',
        session_id: 'sess_1',
        url: 'https://verify.didit.me/session/tok_123',
      }),
    ).toEqual({
      sessionToken: 'tok_123',
      sessionId: 'sess_1',
      url: 'https://verify.didit.me/session/tok_123',
    });
  });

  it('rejects payloads missing a field or with a non-http url', () => {
    expect(() => toDiditSession({ session_id: 'sess_1', url: 'https://x.y' })).toThrow();
    expect(() => toDiditSession({ session_token: 'tok', url: 'https://x.y' })).toThrow();
    expect(() => toDiditSession({ session_token: 'tok', session_id: 'sess_1' })).toThrow();
    expect(() =>
      toDiditSession({ session_token: 'tok', session_id: 'sess_1', url: 'javascript:alert(1)' }),
    ).toThrow();
    expect(() => toDiditSession(null)).toThrow();
    expect(() => toDiditSession([])).toThrow();
  });
});
