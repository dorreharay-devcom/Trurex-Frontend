import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isNeedByCurrent } from '~/features/rex-requests/lib/needByWindow';

describe('isNeedByCurrent', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-28T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps ASAP for three days', () => {
    expect(isNeedByCurrent('asap', '2026-12-26T12:00:00.000Z')).toBe(true);
    expect(isNeedByCurrent('asap', '2026-12-25T11:00:00.000Z')).toBe(false);
  });

  it('keeps This week for seven days', () => {
    expect(isNeedByCurrent('this_week', '2026-12-22T12:00:00.000Z')).toBe(true);
    expect(isNeedByCurrent('this_week', '2026-12-20T12:00:00.000Z')).toBe(false);
  });

  it('keeps This month for thirty days', () => {
    expect(isNeedByCurrent('this_month', '2026-12-01T12:00:00.000Z')).toBe(true);
    expect(isNeedByCurrent('this_month', '2026-10-26T12:00:00.000Z')).toBe(false);
  });

  it('never expires No rush', () => {
    expect(isNeedByCurrent('no_rush', '2020-01-01T12:00:00.000Z')).toBe(true);
  });

  it('treats an invalid date as expired', () => {
    expect(isNeedByCurrent('this_week', 'not a date')).toBe(false);
  });
});
