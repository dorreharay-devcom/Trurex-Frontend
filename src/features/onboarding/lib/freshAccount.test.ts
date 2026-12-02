import { describe, expect, it } from 'vitest';
import { isFreshAccount } from '~/features/onboarding/lib/freshAccount';

describe('isFreshAccount', () => {
  it('treats an account first signed in as it was created as fresh', () => {
    expect(
      isFreshAccount({
        created_at: '2026-12-02T10:00:00.000Z',
        last_sign_in_at: '2026-12-02T10:00:00.412Z',
      }),
    ).toBe(true);
  });

  it('treats an existing account signing in again as not fresh', () => {
    expect(
      isFreshAccount({
        created_at: '2026-08-14T09:30:00.000Z',
        last_sign_in_at: '2026-12-02T10:00:00.000Z',
      }),
    ).toBe(false);
  });

  it('treats an account first signed in long after it was created as not fresh', () => {
    expect(
      isFreshAccount({
        created_at: '2026-12-02T10:00:00.000Z',
        last_sign_in_at: '2026-12-02T10:05:00.000Z',
      }),
    ).toBe(false);
  });

  it('treats an account without a sign-in time as not fresh', () => {
    expect(isFreshAccount({ created_at: '2026-12-02T10:00:00.000Z' })).toBe(false);
  });
});
