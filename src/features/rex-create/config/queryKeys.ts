export const REX_CREATE_QUERY_KEYS = {
  allCategoryConfigs: ['rexAllCategoryCreateConfigs'],
  categoryConfig: (categoryCode: string | null) =>
    ['rexCategoryCreateConfig', categoryCode] as const,
  placeSearch: (query: string) => ['rexPlaceSearch', query] as const,
} as const;
