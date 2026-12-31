import { describe, expect, it } from 'vitest';
import { buttonA11y, headerA11y, liveRegionA11y, tabA11y } from '~/shared/lib/a11y';

describe('a11y helpers', () => {
  it('builds button, tab, header, and live region props', () => {
    expect(buttonA11y('Retry', { disabled: true, selected: false, hint: 'again' })).toMatchObject({
      accessibilityRole: 'button',
      accessibilityHint: 'again',
      accessibilityState: { disabled: true, selected: false },
    });
    expect(tabA11y('Discover', true).accessibilityState).toEqual({ selected: true });
    expect(headerA11y('Profile').accessibilityRole).toBe('header');
    expect(liveRegionA11y("You're offline").accessibilityLiveRegion).toBe('polite');
  });
});
