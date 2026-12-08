export const DISCOVER_TAB = {
  latestRex: 'latest_rex',
  rexRequest: 'rex_request',
  collections: 'collections',
} as const;

export type DiscoverTab = (typeof DISCOVER_TAB)[keyof typeof DISCOVER_TAB];

export const DISCOVER_TABS = [
  { id: DISCOVER_TAB.latestRex, label: 'Latest Rex' },
  { id: DISCOVER_TAB.rexRequest, label: 'Rex Request' },
  { id: DISCOVER_TAB.collections, label: 'Collections' },
] as const;
