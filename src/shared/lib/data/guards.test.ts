import { describe, expect, it } from 'vitest';
import {
  coerceId,
  coerceNonEmptyId,
  coerceStringList,
  finiteNum,
  firstBoolean,
  firstFiniteNumber,
  firstFiniteNumberInInclusiveRange,
  firstNonEmptyString,
  firstPositiveFiniteNumber,
  firstRecord,
  isFiniteNumber,
  isHexUuidString,
  isBoolean,
  isDefined,
  isNonEmptyString,
  isOneOf,
  isPlainObject,
  isPositiveFiniteNumber,
  isStrictUuid,
  isString,
  omitUndefined,
  optionalBoolean,
  optionalFiniteNumber,
  optStr,
  optStrUndef,
  parseRelationshipStatus,
  rowsTotalCount,
  trimmedString,
  unknownAsArray,
  unknownErrorCode,
  unknownErrorMessage,
} from '~/shared/lib/data/guards';
import { RELATIONSHIP_STATUS } from '~/shared/config/relationshipStatus';

const UUID = '550e8400-e29b-41d4-a716-446655440000';

describe('type guards', () => {
  it('narrows strings, booleans and defined values', () => {
    expect(isString('')).toBe(true);
    expect(isString(1)).toBe(false);
    expect(isBoolean(false)).toBe(true);
    expect(isBoolean('true')).toBe(false);
    expect(isDefined(null)).toBe(true);
    expect(isDefined(undefined)).toBe(false);
    expect([1, undefined, 2].filter(isDefined)).toEqual([1, 2]);
  });

  it('reads the first boolean field, or nothing', () => {
    const record = { a: 'true', b: 0, c: false, d: true };
    expect(optionalBoolean(record, 'a', 'b', 'c', 'd')).toBe(false);
    expect(optionalBoolean(record, 'a', 'b')).toBeUndefined();
    expect(firstBoolean(record, 'a', 'b')).toBe(false);
    expect(firstBoolean(record, 'd')).toBe(true);
  });

  it('accepts only positive finite numbers', () => {
    expect(isPositiveFiniteNumber(0.5)).toBe(true);
    expect(isPositiveFiniteNumber(0)).toBe(false);
    expect(isPositiveFiniteNumber(-1)).toBe(false);
    expect(isPositiveFiniteNumber(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isPositiveFiniteNumber('3')).toBe(false);
  });

  it('builds a guard for a fixed set of string values', () => {
    const isSize = isOneOf(['small', 'large'] as const);
    expect(isSize('small')).toBe(true);
    expect(isSize('medium')).toBe(false);
    expect(isSize(1)).toBe(false);
    expect(isSize(null)).toBe(false);
    expect(['small', 'huge', 'large', 7].filter(isSize)).toEqual(['small', 'large']);
  });

  it('trims strings and turns anything else into an empty string', () => {
    expect(trimmedString('  hi ')).toBe('hi');
    expect(trimmedString('   ')).toBe('');
    expect(trimmedString(null)).toBe('');
    expect(trimmedString(42)).toBe('');
  });
});

describe('unknown error fields', () => {
  it('reads the error code when it is a string', () => {
    expect(unknownErrorCode({ code: 'CSUS1' })).toBe('CSUS1');
    expect(unknownErrorCode(Object.assign(new Error('failed'), { code: 'BIZ04' }))).toBe('BIZ04');
    expect(unknownErrorCode({ code: 42 })).toBeUndefined();
    expect(unknownErrorCode('CSUS1')).toBeUndefined();
    expect(unknownErrorCode(null)).toBeUndefined();
  });

  it('reads a non-empty message from errors and plain objects', () => {
    expect(unknownErrorMessage(new Error('Name is taken'), 'fallback')).toBe('Name is taken');
    expect(unknownErrorMessage({ message: 'Server said no' }, 'fallback')).toBe('Server said no');
    expect(unknownErrorMessage(new Error(''), 'fallback')).toBe('fallback');
    expect(unknownErrorMessage({ message: 500 }, 'fallback')).toBe('fallback');
    expect(unknownErrorMessage('plain text', 'fallback')).toBe('fallback');
    expect(unknownErrorMessage(undefined, 'fallback')).toBe('fallback');
  });
});

describe('guards core coercion', () => {
  it('primitives and object/array helpers', () => {
    expect(isFiniteNumber(1)).toBe(true);
    expect(isFiniteNumber(Number.NaN)).toBe(false);
    expect(isNonEmptyString('a')).toBe(true);
    expect(isNonEmptyString('')).toBe(false);
    expect(isPlainObject({})).toBe(true);
    expect(isPlainObject([])).toBe(false);
    expect(optStr(1)).toBeNull();
    expect(optStr('x')).toBe('x');
    expect(optStrUndef(1)).toBeUndefined();
    expect(optStrUndef('y')).toBe('y');
    expect(coerceId(null)).toBe('');
    expect(coerceId(12)).toBe('12');
    expect(coerceNonEmptyId('')).toBeNull();
    expect(coerceNonEmptyId('id')).toBe('id');
    expect(finiteNum('no', 3)).toBe(3);
    expect(finiteNum(2)).toBe(2);
    expect(unknownAsArray(null)).toEqual([]);
    expect(unknownAsArray([1])).toEqual([1]);
    expect(unknownAsArray('solo')).toEqual(['solo']);
  });

  it('uuid + relationship status', () => {
    expect(isHexUuidString(UUID)).toBe(true);
    expect(isStrictUuid(UUID)).toBe(true);
    expect(isStrictUuid('00000000-0000-0000-0000-000000000000')).toBe(false);
    expect(parseRelationshipStatus(RELATIONSHIP_STATUS.following)).toBe(
      RELATIONSHIP_STATUS.following,
    );
    expect(parseRelationshipStatus('nope')).toBeNull();
    expect(parseRelationshipStatus(1)).toBeNull();
  });

  it('record field scanners', () => {
    const row = {
      a: '  hi ',
      b: '',
      n: '3.5',
      zero: 0,
      bad: 'x',
      range: 4,
      flag: true,
      keep: 1,
      drop: undefined,
    };
    expect(firstNonEmptyString(row, 'b', 'a')).toBe('hi');
    expect(firstFiniteNumber(row, 9, 'bad', 'n')).toBe(3.5);
    expect(optionalFiniteNumber(row, 'bad')).toBeUndefined();
    expect(firstPositiveFiniteNumber(row, 'zero', 'n')).toBe(3.5);
    expect(firstFiniteNumberInInclusiveRange(row, 1, 5, 'range')).toBe(4);
    expect(firstFiniteNumberInInclusiveRange(row, 1, 5, 'zero')).toBeNull();
    expect(firstBoolean(row, 'missing', 'flag')).toBe(true);
    expect(firstBoolean(row, 'missing')).toBe(false);
    expect(omitUndefined(row)).toEqual({
      a: '  hi ',
      b: '',
      n: '3.5',
      zero: 0,
      bad: 'x',
      range: 4,
      flag: true,
      keep: 1,
    });
  });

  it('lists and first record', () => {
    expect(coerceStringList([' a ', '', 2])).toEqual(['a', '2']);
    expect(coerceStringList('["x","y"]')).toEqual(['x', 'y']);
    expect(coerceStringList('not-json')).toEqual([]);
    expect(firstRecord(null)).toBeNull();
    expect(firstRecord([])).toBeNull();
    expect(firstRecord([{ a: 1 }])).toEqual({ a: 1 });
    expect(firstRecord({ a: 1 })).toEqual({ a: 1 });
    expect(firstRecord([1])).toBeNull();
    expect(rowsTotalCount([])).toBeUndefined();
    expect(rowsTotalCount([{ total_count: null }])).toBeUndefined();
    expect(rowsTotalCount([{ total_count: 12 }, { total_count: 12 }])).toBe(12);
  });
});
