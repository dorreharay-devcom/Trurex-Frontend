import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { RecSummary } from '~/features/collections/types/recSummary';
import { modalConfig } from '~/shared/config/overlaySheet';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';
import type { Recommendation } from '~/shared/types/recommendation';
import { toastSuccess } from '~/shared/lib/appToast';

const SAVE_SHEET_TOAST_DELAY_MS = modalConfig.timing.sheetCloseMs + 180;

export function useSaveToCollection() {
  const queryClient = useQueryClient();
  const [saveTarget, setSaveTarget] = useState<RecSummary | null>(null);

  const openForRec = useCallback((rec: Recommendation) => {
    setSaveTarget({
      id: rec.id,
      place_name: rec.title,
      category_code: rec.categoryId,
      location: rec.location,
      isSaved: rec.isSaved,
    });
  }, []);

  const close = useCallback(() => {
    setSaveTarget(null);
    queryClient.invalidateQueries({ queryKey: REX_QUERY_KEYS.discoverFeed });
  }, [queryClient]);

  const notifyCollectionCreated = useCallback((collectionName: string) => {
    setTimeout(() => {
      toastSuccess('New collection added', `Added to ${collectionName}`);
    }, SAVE_SHEET_TOAST_DELAY_MS);
  }, []);

  return { saveTarget, openForRec, close, notifyCollectionCreated };
}
