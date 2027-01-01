import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';
import { getThankCopyOptions } from '~/features/rex-detail/api/thankRexApi';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';

const thankCopyOptionsQuery = queryOptions({
  queryKey: REX_QUERY_KEYS.thankCopyOptions,
  queryFn: getThankCopyOptions,
  staleTime: Infinity,
});

export function useThankCopyOptions(enabled: boolean) {
  return useQuery({ ...thankCopyOptionsQuery, enabled });
}

export function useRefreshThankCopyOptions() {
  const queryClient = useQueryClient();
  return () => queryClient.prefetchQuery({ ...thankCopyOptionsQuery, staleTime: 0 });
}
