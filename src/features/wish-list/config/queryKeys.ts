import { PRODUCT_BRAND_REXES_QUERY_KEY_ROOT } from '~/shared/config/queryKeys';

export const WISH_LIST_QUERY_KEYS = {
  mine: ['wish-list', 'mine'] as const,
  user: (userId: string) => ['wish-list', 'user', userId] as const,
  productBrandRexesBase: PRODUCT_BRAND_REXES_QUERY_KEY_ROOT,
  productBrandRexes: (search: string) => [...PRODUCT_BRAND_REXES_QUERY_KEY_ROOT, search] as const,
};
