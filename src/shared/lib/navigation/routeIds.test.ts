import { describe, expect, it } from 'vitest';
import {
  firstRouteParam,
  parseOptionalRouteId,
  searchParam,
} from '~/shared/lib/navigation/routeIds';

const UUID = '550e8400-e29b-41d4-a716-446655440000';

describe('routeIds', () => {
  it('parses valid uuid ids only', () => {
    expect(parseOptionalRouteId(UUID)).toBe(UUID);
    expect(parseOptionalRouteId(` ${UUID} `)).toBe(UUID);
    expect(parseOptionalRouteId([UUID, 'x'])).toBe(UUID);
    expect(parseOptionalRouteId('nope')).toBeNull();
    expect(parseOptionalRouteId(undefined)).toBeNull();
  });

  it('reads first non-empty route param', () => {
    expect(firstRouteParam([' a ', 'b'])).toBe('a');
    expect(firstRouteParam('  ')).toBeUndefined();
    expect(firstRouteParam(undefined)).toBeUndefined();
  });

  it('omits empty search params from setParams', () => {
    expect(searchParam(null)).toBeUndefined();
    expect(searchParam('')).toBeUndefined();
    expect(searchParam('followers')).toBe('followers');
  });
});
