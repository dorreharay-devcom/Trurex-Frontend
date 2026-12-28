import { describe, expect, it } from 'vitest';
import { toProfileData } from '~/features/profile/lib/toProfileData';
import type { ProfileUserRow } from '~/features/profile/types/profile';

const ROW: ProfileUserRow = {
  id: 'u1',
  display_name: 'Ana',
  handle: 'ana',
  avatar_url: null,
  bio: null,
  location: null,
  currently_binging: null,
  currently_listening_to: null,
  currently_reading: null,
  trust_score: 0,
  rex_score: 0,
  rex_tier: null,
  followers_count: 0,
  following_count: 0,
  rexes_created_count: 0,
  relationship_status: null,
};

describe('toProfileData wishListCount', () => {
  it('uses the backend wish_list_count, including zero', () => {
    expect(toProfileData({ ...ROW, wish_list_count: 12 }).wishListCount).toBe(12);
    expect(toProfileData({ ...ROW, wish_list_count: 0 }).wishListCount).toBe(0);
  });

  it('is null when the viewer may not see the count', () => {
    expect(toProfileData({ ...ROW, wish_list_count: null }).wishListCount).toBeNull();
    expect(toProfileData(ROW).wishListCount).toBeNull();
  });
});
