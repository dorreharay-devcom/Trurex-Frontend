export const PROFILE_SECTION = {
  recs: 'recs',
  collections: 'collections',
  rexRequests: 'rexRequests',
} as const;

export type ProfileSection = (typeof PROFILE_SECTION)[keyof typeof PROFILE_SECTION];

export const PROFILE_SECTION_TITLES: Record<ProfileSection, string> = {
  recs: 'Rex',
  collections: 'Collections',
  rexRequests: 'Requests',
};

const PROFILE_SECTION_VALUES = new Set<string>(Object.values(PROFILE_SECTION));

export function parseProfileSection(value: string | undefined): ProfileSection | null {
  return value != null && PROFILE_SECTION_VALUES.has(value) ? (value as ProfileSection) : null;
}
