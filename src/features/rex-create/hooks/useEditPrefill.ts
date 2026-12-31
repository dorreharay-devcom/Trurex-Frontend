import { useCallback, useLayoutEffect, useRef } from 'react';
import { skipToken, useQuery } from '@tanstack/react-query';
import { fetchRexForEdit } from '~/features/rex-create/api/rexCreateApi';
import type { RexForEditRow } from '~/features/rex-create/types/rexForEdit';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';

type UseEditPrefillArgs = {
  editRexId: string | null;
  applyEditPrefill: (row: RexForEditRow) => void;
};

export function useEditPrefill({ editRexId, applyEditPrefill }: UseEditPrefillArgs) {
  const appliedEditIdRef = useRef<string | null>(null);

  const {
    data: editRow,
    isLoading: editLoading,
    isError: editLoadError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: REX_QUERY_KEYS.forEdit(editRexId),
    queryFn: editRexId != null ? () => fetchRexForEdit(editRexId) : skipToken,
    staleTime: 0,
  });

  useLayoutEffect(() => {
    if (!editRow || appliedEditIdRef.current === editRow.id) return;
    applyEditPrefill(editRow);
    appliedEditIdRef.current = editRow.id;
  }, [editRow, applyEditPrefill]);

  const retryEdit = useCallback(() => {
    void refetch();
  }, [refetch]);

  return {
    editLoading: editLoading && !editLoadError,
    editLoadError: editRexId != null && editLoadError,
    editRetrying: isFetching && editLoadError,
    retryEdit,
  };
}
