import { describe, expect, it } from 'vitest';
import { formatCompactCount } from '~/shared/lib/data/compactCount';

describe('formatCompactCount', () => {
  it('shows every digit below ten thousand', () => {
    expect(formatCompactCount(0)).toBe('0');
    expect(formatCompactCount(128)).toBe('128');
    expect(formatCompactCount(1204)).toBe('1,204');
    expect(formatCompactCount(9999)).toBe('9,999');
  });

  it('shortens thousands with one decimal below a hundred thousand', () => {
    expect(formatCompactCount(10_000)).toBe('10K');
    expect(formatCompactCount(12_480)).toBe('12.4K');
    expect(formatCompactCount(99_999)).toBe('99.9K');
  });

  it('drops the decimal from a hundred thousand', () => {
    expect(formatCompactCount(100_000)).toBe('100K');
    expect(formatCompactCount(999_999)).toBe('999K');
  });

  it('shortens millions the same way', () => {
    expect(formatCompactCount(1_000_000)).toBe('1M');
    expect(formatCompactCount(1_250_000)).toBe('1.2M');
    expect(formatCompactCount(123_456_789)).toBe('123M');
  });
});
