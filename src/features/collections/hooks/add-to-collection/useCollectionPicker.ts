import { useCallback, useEffect, useMemo, useState } from 'react';
import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query';
import { CollectionsApi } from '~/features/collections/api/collectionsApi';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import { selectionWithOverrides } from '~/features/collections/lib/mappers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import type { UserCollection } from '~/features/collections/types/collection';
import type { RecSummary } from '~/features/collections/types/recSummary';

export type CollectionWithCount = UserCollection & { item_count: number };

const LOAD_ERROR_MESSAGE = 'Failed to load collections';
const NO_OVERRIDES: ReadonlyMap<string, boolean> = new Map();

export function useCollectionPicker(open: boolean, rec: RecSummary | null) {
  const { activeProfileId } = useAccountMode();
  const [overrides, setOverrides] = useState(NO_OVERRIDES);
  const [actionError, setError] = useState<string | null>(null);
  const rexId = rec?.id;
  const target = open && rexId && activeProfileId ? { profileId: activeProfileId, rexId } : null;

  const collectionsQuery = useQuery({
    queryKey: COLLECTIONS_QUERY_KEYS.pickerCollections(activeProfileId),
    queryFn: target ? () => CollectionsApi.userCollections(target.profileId) : skipToken,
    staleTime: 0,
  });
  const membershipQuery = useQuery({
    queryKey: COLLECTIONS_QUERY_KEYS.rexMembership(rexId),
    queryFn: target ? () => CollectionsApi.myCollectionIdsForRex(target.rexId) : skipToken,
    placeholderData: keepPreviousData,
    staleTime: 0,
  });

  useEffect(() => {
    if (!open || !rexId) return;
    setOverrides(NO_OVERRIDES);
    setError(null);
  }, [open, rexId]);

  const collections = useMemo<CollectionWithCount[]>(
    () => (collectionsQuery.data ?? []).map((c) => ({ ...c, item_count: c.rex_count ?? 0 })),
    [collectionsQuery.data],
  );
  const original = useMemo(() => new Set(membershipQuery.data), [membershipQuery.data]);
  const selected = useMemo(
    () => selectionWithOverrides(original, overrides),
    [original, overrides],
  );
  const toggle = useCallback(
    (id: string) =>
      setOverrides((prev) => new Map(prev).set(id, !(prev.get(id) ?? original.has(id)))),
    [original],
  );

  const queries = [collectionsQuery, membershipQuery];
  const loading = queries.some(
    (query) => query.isFetching && (query.data === undefined || query.isPlaceholderData),
  );
  const loadFailed = queries.some((query) => query.isError && !query.isFetching);

  const reload = () => {
    setError(null);
    return Promise.all(queries.map((query) => query.refetch()));
  };

  return {
    collections,
    selected,
    original,
    loading,
    error: actionError ?? (loadFailed ? LOAD_ERROR_MESSAGE : null),
    setError,
    toggle,
    reload,
  };
}

export type CollectionPickerState = ReturnType<typeof useCollectionPicker>;
