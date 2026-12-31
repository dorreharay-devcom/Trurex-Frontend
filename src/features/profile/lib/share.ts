import type { ProfileData } from '~/features/profile/types/profile';
import { buildShareUrl, shareOrCopyLink } from '~/shared/lib/share';

export const PROFILE_SHARE_TITLE = 'TruRex Profile';

export function normalizeProfileHandleSlug(handle: string | null | undefined): string | null {
  if (!handle?.trim()) return null;
  const slug = handle.trim().replace(/^@/, '');
  return slug || null;
}

export function hasProfileUsername(handle: string | null | undefined): boolean {
  return normalizeProfileHandleSlug(handle) != null;
}

export function profileShareSlug(profile: Pick<ProfileData, 'handle' | 'userId'>): string {
  const fromHandle = normalizeProfileHandleSlug(profile.handle);
  if (fromHandle) return fromHandle;
  return profile.userId;
}

export function buildProfileShareUrl(slug: string): string {
  if (!slug) return '';
  return buildShareUrl(`/user/${slug}`);
}

export function profileShareMessage(whose: string): string {
  return `Check out ${whose} profile on TruRex`;
}

export function shareProfile(
  profile: Pick<ProfileData, 'handle' | 'userId' | 'displayName'>,
  isOwnProfile: boolean,
): Promise<void> {
  const url = buildProfileShareUrl(profileShareSlug(profile));
  const message = profileShareMessage(
    isOwnProfile ? 'my' : `${profile.displayName || 'someone'}'s`,
  );
  return shareOrCopyLink({ title: PROFILE_SHARE_TITLE, message, mobileMessage: message, url });
}
