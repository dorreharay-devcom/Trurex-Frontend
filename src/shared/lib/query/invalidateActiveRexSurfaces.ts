import type { QueryClient } from '@tanstack/react-query';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import {
  PLACE_REXES_QUERY_KEY_ROOT,
  PLACE_SUMMARY_QUERY_KEY_ROOT,
  REX_QUERY_KEYS,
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
      queryKey: COLLECTIONS_QUERY_KEYS.collectionDetail,
      refetchType: 'active',
    });
    void queryClient.invalidateQueries({
      queryKey: COLLECTIONS_QUERY_KEYS.myCollections,
      refetchType: 'active',
    });
  }

  if (options?.editRexId) {
    void queryClient.invalidateQueries({ queryKey: REX_QUERY_KEYS.detail(options.editRexId) });
    void queryClient.invalidateQueries({ queryKey: REX_QUERY_KEYS.forEdit(options.editRexId) });
  }
}
