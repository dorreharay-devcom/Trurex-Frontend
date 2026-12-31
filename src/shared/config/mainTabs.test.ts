import { describe, expect, it } from 'vitest';
import { TAB, tabFromPathname } from '~/shared/config/mainTabs';

describe('tabFromPathname', () => {
  it('picks the tab whose path the url is in', () => {
    expect(tabFromPathname('/discover')).toBe(TAB.discover);
    expect(tabFromPathname('/gems')).toBe(TAB.faves);
    expect(tabFromPathname('/gems/wishlist')).toBe(TAB.faves);
    expect(tabFromPathname('/circles/abc')).toBe(TAB.circles);
    expect(tabFromPathname('/map?lat=1')).toBe(TAB.map);
    expect(tabFromPathname('/profile/settings')).toBe(TAB.profile);
  });

  it('falls back to Discover for no path, other paths and look-alike prefixes', () => {
    expect(tabFromPathname(null)).toBe(TAB.discover);
    expect(tabFromPathname('')).toBe(TAB.discover);
    expect(tabFromPathname('/rex/123')).toBe(TAB.discover);
    expect(tabFromPathname('/gemstones')).toBe(TAB.discover);
  });
});
