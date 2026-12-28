import { useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  CIRCLES_QUERY_KEYS,
  CONNECTION_DEPENDENT_QUERY_KEYS,
} from '~/features/circles/config/queryKeys';
import type { NetworkUserRow } from '~/features/circles/types/networkUser';

const CIRCLES_PAGE_QUERY_KEYS = [
  CIRCLES_QUERY_KEYS.myCircles,
  CIRCLES_QUERY_KEYS.peopleSuggestions,
  ...CONNECTION_DEPENDENT_QUERY_KEYS,
];

type AssignTarget = { id: string; name: string };

export type CirclesPageState = ReturnType<typeof useCirclesPageState>;

export function useCirclesPageState() {
  const [assignTarget, setAssignTarget] = useState<AssignTarget | null>(null);
  const queryClient = useQueryClient();

  const refresh = useCallback(
    () =>
      Promise.all(
        CIRCLES_PAGE_QUERY_KEYS.map((queryKey) =>
          queryClient.refetchQueries({ queryKey: [...queryKey], type: 'active' }),
        ),
      ),
    [queryClient],
  );

  return {
    refresh,
    assignTarget,
    openAssign: (row: NetworkUserRow) =>
      setAssignTarget({ id: row.user_id, name: row.display_name || 'Member' }),
    closeAssign: () => setAssignTarget(null),
  };
}
