import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import { toRecSummary } from '~/features/collections/lib/mappers';
import type { RecSummary } from '~/features/collections/types/recSummary';
import type { Recommendation } from '~/shared/types/recommendation';

export function useAddToCollectionSheet() {
  const queryClient = useQueryClient();
  const [rec, setRec] = useState<RecSummary | null>(null);

  const open = useCallback((recommendation: Recommendation) => {
    setRec(toRecSummary(recommendation));
  }, []);
  const close = useCallback(() => {
    setRec(null);
    void queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.myCollections] });
  }, [queryClient]);

  return { rec, open, close };
}
