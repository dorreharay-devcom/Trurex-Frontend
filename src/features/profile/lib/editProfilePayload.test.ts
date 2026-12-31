import { describe, expect, it } from 'vitest';
import type { ProfileUserRow } from '~/features/profile/types/profile';
import { editProfileFieldsFrom, toUpdateProfileInput } from './editProfilePayload';

const profileRow = (overrides: Partial<ProfileUserRow> = {}): ProfileUserRow => ({
  id: 'user-1',
  display_name: 'Ann Lee',
  handle: '@Ann Lee',
  avatar_url: null,
  bio: null,
  location: 'Kyiv',
  currently_binging: null,
  currently_listening_to: 'Jazz',
  currently_reading: null,
  trust_score: 0,
  rex_score: 0,
  rex_tier: null,
  followers_count: 0,
  following_count: 0,
  rexes_created_count: 0,
  relationship_status: null,
  ...overrides,
});

describe('editProfileFieldsFrom', () => {
  it('turns nullable profile columns into editable strings', () => {
    expect(editProfileFieldsFrom(profileRow())).toEqual({
      displayName: 'Ann Lee',
      handle: 'Ann Lee',
      bio: '',
      location: 'Kyiv',
      currently: { binging: '', listening: 'Jazz', reading: '' },
    });
  });

  it('falls back to empty strings when the row has no values', () => {
    expect(
      editProfileFieldsFrom(profileRow({ display_name: '', handle: null, location: null })),
    ).toMatchObject({ displayName: '', handle: '', location: '' });
  });
});

describe('toUpdateProfileInput', () => {
  it('saves loaded fields with a normalized handle', () => {
    expect(toUpdateProfileInput(editProfileFieldsFrom(profileRow()))).toEqual({
      display_name: 'Ann Lee',
      handle: 'annlee',
      bio: '',
      location: 'Kyiv',
      currently_binging: '',
      currently_listening_to: 'Jazz',
      currently_reading: '',
    });
  });
});
