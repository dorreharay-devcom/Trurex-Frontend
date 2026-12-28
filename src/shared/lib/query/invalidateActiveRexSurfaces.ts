import type { QueryClient } from '@tanstack/react-query';
import {
  PLACE_REXES_QUERY_KEY_ROOT,
  PLACE_SUMMARY_QUERY_KEY_ROOT,
} from '~/shared/config/queryKeys';
import {
  AFTER_CREATE_FEED_KEYS,
  AFTER_CREATE_MAP_KEYS,
} from '~/shared/lib/query/invalidateAfterRexWrite';

const REX_SURFACE_KEYS = [...AFTER_CREATE_FEED_KEYS, ...AFTER_CREATE_MAP_KEYS] as const;

export function invalidateActiveRexSurfaces(
  queryClient: QueryClient,
  options?: { editRexId?: string | null; includeCollections?: boolean },
) {
  for (const queryKey of REX_SURFACE_KEYS) {
    void queryClient.invalidateQueries({ queryKey, refetchType: 'active' });
  }

  void queryClient.invalidateQueries({
    queryKey: PLACE_SUMMARY_QUERY_KEY_ROOT,
    refetchType: 'active',
  });
  void queryClient.invalidateQueries({
    queryKey: PLACE_REXES_QUERY_KEY_ROOT,
    refetchType: 'active',
  });

  if (options?.includeCollections !== false) {
    void queryClient.invalidateQueries({
      queryKey: ['collection-detail'],
      refetchType: 'active',
    });
    void queryClient.invalidateQueries({
      queryKey: ['my-collections'],
      refetchType: 'active',
    });
  }

  if (options?.editRexId) {
    void queryClient.invalidateQueries({ queryKey: ['rexDetail', options.editRexId] });
    void queryClient.invalidateQueries({ queryKey: ['rexForEdit', options.editRexId] });
  }
}
