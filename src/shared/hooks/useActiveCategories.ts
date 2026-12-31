import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchActiveCategories, resolveCategoryIconFromRows } from '~/shared/api/categories';
import { ACTIVE_CATEGORIES_QUERY_KEY } from '~/shared/config/queryKeys';

export function useActiveCategories(enabled: boolean) {
  return useQuery({
    queryKey: ACTIVE_CATEGORIES_QUERY_KEY,
    queryFn: fetchActiveCategories,
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCategoryIcon(categoryCode: string | null | undefined, enabled = true): string {
  const { data } = useActiveCategories(enabled);
  return useMemo(() => resolveCategoryIconFromRows(categoryCode, data), [categoryCode, data]);
}
