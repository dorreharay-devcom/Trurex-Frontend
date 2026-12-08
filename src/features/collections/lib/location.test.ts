import { describe, expect, it } from 'vitest';
import { locationWithoutPlaceName } from './location';

describe('locationWithoutPlaceName', () => {
  it('drops the place name when the address starts with it', () => {
    expect(
      locationWithoutPlaceName(
        'Viktoriia Studio Massage Therapy, Bridge Street, Warwick, UK',
        'Viktoriia Studio Massage Therapy',
      ),
    ).toBe('Bridge Street, Warwick, UK');
  });

  it('ignores letter case when matching the place name', () => {
    expect(locationWithoutPlaceName('lune, Fitzroy, VIC', 'Lune')).toBe('Fitzroy, VIC');
  });

  it('keeps addresses that do not start with the place name', () => {
    expect(locationWithoutPlaceName('Bridge Street, Warwick', 'Lune')).toBe(
      'Bridge Street, Warwick',
    );
  });

  it('returns null for an empty location', () => {
    expect(locationWithoutPlaceName('  ', 'Lune')).toBeNull();
    expect(locationWithoutPlaceName(null, 'Lune')).toBeNull();
  });
});
