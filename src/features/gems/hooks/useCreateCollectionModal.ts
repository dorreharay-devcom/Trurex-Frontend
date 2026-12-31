import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';

export function useCreateCollectionModal(onOpenCollection?: (collectionId: string) => void) {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const onCreated = useCallback(
    (collectionId: string) => {
      setIsOpen(false);
      void queryClient.invalidateQueries({ queryKey: [...COLLECTIONS_QUERY_KEYS.myCollections] });
      onOpenCollection?.(collectionId);
    },
    [queryClient, onOpenCollection],
  );

  return { isOpen, open, close, onCreated };
}
