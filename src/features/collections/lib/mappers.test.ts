import { describe, expect, it } from 'vitest';
import { collectionMembershipDiff, selectionWithOverrides } from './mappers';

describe('selectionWithOverrides', () => {
  it('keeps the original selection when nothing was overridden', () => {
    expect(selectionWithOverrides(new Set(['a', 'b']), new Map())).toEqual(new Set(['a', 'b']));
  });

  it('drops deselected members and adds selected non-members', () => {
    const overrides = new Map([
      ['b', false],
      ['c', true],
    ]);
    expect(selectionWithOverrides(new Set(['a', 'b']), overrides)).toEqual(new Set(['a', 'c']));
  });

  it('keeps the user choice when membership changes underneath it', () => {
    const overrides = new Map([
      ['a', true],
      ['b', false],
    ]);
    expect(selectionWithOverrides(new Set(), overrides)).toEqual(new Set(['a']));
    expect(selectionWithOverrides(new Set(['a', 'b']), overrides)).toEqual(new Set(['a']));
  });
});

describe('collectionMembershipDiff', () => {
  it('turns overridden selection into the adds and removes it implies', () => {
    const original = new Set(['a', 'b']);
    const selected = selectionWithOverrides(
      original,
      new Map([
        ['a', true],
        ['b', false],
        ['c', true],
      ]),
    );
    expect(collectionMembershipDiff(selected, original)).toEqual({
      toAdd: ['c'],
      toRemove: ['b'],
    });
  });
});
