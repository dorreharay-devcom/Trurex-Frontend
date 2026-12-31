import type { User } from '@supabase/supabase-js';
import type { CategoryTagOption } from '~/features/rex-create/types/categoryCreateConfig';
import {
  SEARCH_MODE,
  type CreateRecSearchPlace,
  type SearchEntryMode,
} from '~/features/rex-create/types/create';
import type { ProfileData } from '~/features/profile/types/profile';
import { optStr } from '~/shared/lib/data/guards';

export type ConfirmAuthorPreview = {
  name: string;
  handle: string;
  initials: string;
};

const GUEST_AUTHOR: ConfirmAuthorPreview = { name: 'You', handle: '', initials: '?' };

const initialOf = (word: string) => word.charAt(0);

function initialsFromDisplayName(displayName: string, email = ''): string {
  const [firstWord = '', secondWord] = displayName.split(/\s+/).filter(Boolean);
  if (secondWord) return `${initialOf(firstWord)}${initialOf(secondWord)}`.toUpperCase();
  if (firstWord.length > 1) return firstWord.slice(0, 2).toUpperCase();
  if (firstWord) return `${firstWord.toUpperCase()}${email.charAt(1).toUpperCase()}`.slice(0, 2);
  return email.charAt(0).toUpperCase() || GUEST_AUTHOR.initials;
}

function emailLocalPart(email = ''): string {
  const [localPart] = email.split('@');
  return localPart;
}

export function authorFromAuthUser(user: User | null | undefined): ConfirmAuthorPreview {
  if (!user) return GUEST_AUTHOR;
  const meta: Record<string, unknown> = user.user_metadata ?? {};
  const localPart = emailLocalPart(user.email);
  const name = optStr(meta.display_name)?.trim() || localPart || GUEST_AUTHOR.name;
  const handle = optStr(meta.handle)?.trim().replace(/^@/, '') || localPart;
  return {
    name,
    handle: handle ? `@${handle}` : '',
    initials: initialsFromDisplayName(name, user.email),
  };
}

export function authorForConfirmPreview(
  user: User | null | undefined,
  profile: ProfileData | null | undefined,
): ConfirmAuthorPreview {
  const fromAuth = authorFromAuthUser(user);
  if (!profile) return fromAuth;
  const name = profile.displayName?.trim() || fromAuth.name;
  const profileHandle = profile.handle?.replace(/^@/, '').trim();
  return {
    name,
    handle: profileHandle ? `@${profileHandle}` : fromAuth.handle,
    initials: initialsFromDisplayName(name, user?.email),
  };
}

export function averageCategoryRatings(
  scores: Record<string, number | null>,
  valueForMoney?: number | null,
): string | null {
  const filled = Object.values(scores).filter((n): n is number => n != null && n > 0);
  const nums = valueForMoney != null && valueForMoney > 0 ? [...filled, valueForMoney] : filled;
  if (nums.length === 0) return null;
  const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
  return (Math.round(avg * 10) / 10).toFixed(1);
}

export type ConfirmPreviewPlace = {
  title: string;
  addressLines: string[];
};

export function getConfirmPreviewPlace(
  searchMode: SearchEntryMode,
  selectedSearchPlace: CreateRecSearchPlace | null,
  manualName: string,
  manualAddress: string,
  _manualGeotag: { lat: number; lng: number } | null,
  onlineName = '',
  onlineWebsiteUrl = '',
): ConfirmPreviewPlace {
  if (searchMode === SEARCH_MODE.online) {
    const website = onlineWebsiteUrl.trim();
    return {
      title: onlineName.trim() || '—',
      addressLines: website ? [website] : ['No fixed address'],
    };
  }
  if (searchMode === SEARCH_MODE.manual) {
    const addr = manualAddress.trim();
    return {
      title: manualName.trim() || '—',
      addressLines: addr ? [addr] : [],
    };
  }
  if (!selectedSearchPlace) return { title: '—', addressLines: [] };
  const sub = selectedSearchPlace.subtitle.trim();
  return { title: selectedSearchPlace.title, addressLines: sub ? [sub] : [] };
}

export function getConfirmTagLabels(
  selectedSlugs: string[],
  tagOptions: CategoryTagOption[],
): string[] {
  const map = new Map(tagOptions.map((t) => [t.slug, t.label]));
  return selectedSlugs.map((s) => map.get(s) ?? s);
}

export function getConfirmCircleTitles(
  selectedCircleIds: Set<string>,
  lookup: readonly { id: string; title: string }[],
): string[] {
  const map = new Map(lookup.map((c) => [c.id, c.title]));
  return [...selectedCircleIds]
    .map((id) => map.get(id))
    .filter((t): t is string => Boolean(t?.trim()));
}

export function getConfirmSharingLabel(
  privateRex: boolean,
  selectedCircleIds: Set<string>,
  lookup: readonly { id: string; title: string }[],
): string {
  if (privateRex) return 'Only you';
  const titles = getConfirmCircleTitles(selectedCircleIds, lookup);
  if (titles.length > 0) return titles.join(', ');
  if (selectedCircleIds.size > 0) return 'Unavailable circle';
  return 'No one yet';
}
