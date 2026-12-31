import { describe, expect, it } from 'vitest';
import {
  canPostCreateRexShare,
  circleSelectionFromEditRow,
  hasNonPublicMockCircleSelection,
  keepKnownCircleIds,
  PUBLIC_CIRCLE_KEY,
  resolveCreateRexCircleIds,
  resolveCreateRexVisibility,
} from '~/features/rex-create/lib/sharing';
import { REX_VISIBILITY } from '~/shared/config/rexVisibility';

const UUID = '550e8400-e29b-41d4-a716-446655440000';
const BROADER = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';

describe('create sharing', () => {
  it('resolves visibility', () => {
    expect(resolveCreateRexVisibility(new Set(), true)).toBe(REX_VISIBILITY.private);
    expect(resolveCreateRexVisibility(new Set([PUBLIC_CIRCLE_KEY]), false)).toBe(
      REX_VISIBILITY.public,
    );
    expect(resolveCreateRexVisibility(new Set(['pub']), false, 'pub')).toBe(REX_VISIBILITY.public);
    expect(resolveCreateRexVisibility(new Set([UUID]), false)).toBe(REX_VISIBILITY.circles);
  });

  it('filters circle uuids and known keys', () => {
    expect(resolveCreateRexCircleIds(new Set([PUBLIC_CIRCLE_KEY, UUID, 'mock']))).toEqual([UUID]);
    expect(resolveCreateRexCircleIds(new Set(['mock']))).toBeNull();
    expect(keepKnownCircleIds(new Set([PUBLIC_CIRCLE_KEY, UUID, 'gone']), new Set([UUID]))).toEqual(
      new Set([PUBLIC_CIRCLE_KEY, UUID]),
    );
  });

  it('gates can-post and mock circles', () => {
    expect(canPostCreateRexShare(true, new Set())).toBe(true);
    expect(canPostCreateRexShare(false, new Set([PUBLIC_CIRCLE_KEY]))).toBe(true);
    expect(canPostCreateRexShare(false, new Set([UUID]))).toBe(true);
    expect(canPostCreateRexShare(false, new Set(['mock']))).toBe(false);
    expect(hasNonPublicMockCircleSelection(new Set(['mock']))).toBe(true);
    expect(hasNonPublicMockCircleSelection(new Set([UUID]))).toBe(false);
  });

  it('maps an edited rex into the circle selection', () => {
    const publicRex = { visibility: REX_VISIBILITY.public, circle_ids: [] };
    expect(circleSelectionFromEditRow(publicRex, BROADER)).toEqual(new Set([BROADER]));
    expect(circleSelectionFromEditRow(publicRex, null)).toEqual(new Set([PUBLIC_CIRCLE_KEY]));
    expect(
      circleSelectionFromEditRow({ visibility: REX_VISIBILITY.private, circle_ids: [] }, BROADER),
    ).toEqual(new Set());
    expect(
      circleSelectionFromEditRow(
        { visibility: REX_VISIBILITY.circles, circle_ids: [UUID] },
        BROADER,
      ),
    ).toEqual(new Set([UUID]));
  });

  it('treats a circles rex shared with the broader network as public', () => {
    const selection = circleSelectionFromEditRow(
      { visibility: REX_VISIBILITY.circles, circle_ids: [BROADER] },
      BROADER,
    );
    expect(selection).toEqual(new Set([BROADER]));
    expect(resolveCreateRexVisibility(selection, false, BROADER)).toBe(REX_VISIBILITY.public);
    expect(resolveCreateRexCircleIds(selection, BROADER)).toBeNull();
  });

  it('collapses a circles rex that includes the broader network to public', () => {
    const selection = circleSelectionFromEditRow(
      { visibility: REX_VISIBILITY.circles, circle_ids: [UUID, BROADER] },
      BROADER,
    );
    expect(selection).toEqual(new Set([BROADER]));
    expect(resolveCreateRexVisibility(selection, false, BROADER)).toBe(REX_VISIBILITY.public);
  });
});
