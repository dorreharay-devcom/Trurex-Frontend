import type { Href } from 'expo-router';

export const TAB = {
  discover: 'discover',
  faves: 'faves',
  circles: 'circles',
  map: 'map',
  profile: 'profile',
} as const;

export type Tab = (typeof TAB)[keyof typeof TAB];

const TABS = Object.values(TAB);

const TAB_VALUES = new Set<string>(TABS);

export function isTab(value: unknown): value is Tab {
  return typeof value === 'string' && TAB_VALUES.has(value);
}

export const MAIN_TAB_HREF = {
  [TAB.discover]: '/discover',
  [TAB.faves]: '/gems',
  [TAB.circles]: '/circles',
  [TAB.map]: '/map',
  [TAB.profile]: '/profile',
} as const satisfies Record<Tab, Href>;

function isWithinPath(path: string, root: string): boolean {
  return path === root || path.startsWith(`${root}/`);
}

export function tabFromPathname(pathname: string | null | undefined): Tab {
  const path = pathname?.split('?')[0] ?? '';
  return TABS.find((tab) => isWithinPath(path, MAIN_TAB_HREF[tab])) ?? TAB.discover;
}
