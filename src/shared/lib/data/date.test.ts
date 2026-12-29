import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { compactTime, formatCompactRelativeTime, formatRelativeTime } from '~/shared/lib/data/date';

describe('formatCompactRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-28T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('uses minutes, hours and days for the first week', () => {
    expect(formatCompactRelativeTime('2026-12-28T11:59:30.000Z')).toBe('now');
    expect(formatCompactRelativeTime('2026-12-28T11:15:00.000Z')).toBe('45m');
    expect(formatCompactRelativeTime('2026-12-28T02:00:00.000Z')).toBe('10h');
    expect(formatCompactRelativeTime('2026-12-22T12:00:00.000Z')).toBe('6d');
  });

  it('switches to weeks after a week', () => {
    expect(formatCompactRelativeTime('2026-12-21T12:00:00.000Z')).toBe('1w');
    expect(formatCompactRelativeTime('2026-12-01T12:00:00.000Z')).toBe('3w');
  });

  it('shows the date once it is four weeks old', () => {
    expect(compactTime('2026-11-30T12:00:00.000Z')).toEqual({ text: 'Nov 30', relative: false });
    expect(formatCompactRelativeTime('2026-09-05T12:00:00.000Z')).toBe('Sep 5');
  });

  it('adds the year for dates from another year', () => {
    expect(formatCompactRelativeTime('2025-06-15T12:00:00.000Z')).toBe('Jun 15, 2025');
  });

  it('marks recent times as relative', () => {
    expect(compactTime('2026-12-26T12:00:00.000Z')).toEqual({ text: '2d', relative: true });
  });

  it('is empty for an invalid date', () => {
    expect(compactTime('not a date')).toBeNull();
    expect(formatCompactRelativeTime('not a date')).toBe('');
  });
});

describe('formatRelativeTime', () => {
  it('is empty without a valid date', () => {
    expect(formatRelativeTime(null)).toBe('');
    expect(formatRelativeTime('not a date')).toBe('');
  });

  it('describes a valid date', () => {
    expect(formatRelativeTime(new Date().toISOString())).not.toBe('');
  });
});
