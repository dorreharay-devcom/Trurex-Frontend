import { describe, expect, it } from 'vitest';
import { formatRequestLocation } from '~/features/rex-requests/lib/location';

describe('formatRequestLocation', () => {
  it('drops repeated parts and the postal code', () => {
    expect(formatRequestLocation('Lviv, Lviv, Lviv Oblast, Ukraine, 79000')).toBe(
      'Lviv, Lviv Oblast, Ukraine',
    );
  });

  it('drops ZIP+4 codes and ignores case when deduplicating', () => {
    expect(formatRequestLocation('Austin, austin, TX, 78701-1234, USA')).toBe('Austin, TX, USA');
  });

  it('keeps short numbers such as house numbers', () => {
    expect(formatRequestLocation('Khreshchatyk St, 22, Kyiv')).toBe('Khreshchatyk St, 22, Kyiv');
  });

  it('is empty without a location', () => {
    expect(formatRequestLocation(null)).toBe('');
    expect(formatRequestLocation(' , ')).toBe('');
  });
});
