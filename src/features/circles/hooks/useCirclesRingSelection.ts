import { useCallback, useMemo, useState } from 'react';
import { useMyCircles } from '~/features/circles/hooks/data/useMyCircles';
import { broaderNetworkCircleId } from '~/features/circles/lib/display';
import type { CircleDisplayRow } from '~/shared/types/circles';

function keepKnownCircleIds(ids: Set<string>, known: ReadonlySet<string>): Set<string> {
  return new Set([...ids].filter((id) => known.has(id)));
}

export function useCirclesRingSelection() {
  const { data: myCircles } = useMyCircles(true);
  const outerCircleId = useMemo(() => broaderNetworkCircleId(myCircles ?? []), [myCircles]);
  const [selectedCircleIds, setSelectedCircleIds] = useState<Set<string>>(() => new Set());

  const toggleCircleId = useCallback(
    (id: string) => {
      setSelectedCircleIds((prev) => {
        if (id === outerCircleId) {
          return prev.has(id) ? new Set() : new Set([id]);
        }
        const next = new Set(prev);
        if (outerCircleId) next.delete(outerCircleId);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [outerCircleId],
  );

  const ensureDefaultCircleSelectionFromApiOrder = useCallback(
    (rows: CircleDisplayRow[]) => {
      if (!rows.length) return;
      const defaultId = outerCircleId ?? rows[rows.length - 1]!.id;
      const knownIds = new Set(rows.map((r) => r.id));
      setSelectedCircleIds((prev) => {
        const kept = keepKnownCircleIds(prev, knownIds);
        return kept.size === 0 ? new Set([defaultId]) : kept;
      });
    },
    [outerCircleId],
  );

  const prefillFromSharing = useCallback(
    ({ isPublic, circleIds }: { isPublic: boolean; circleIds: string[] | null | undefined }) => {
      setSelectedCircleIds(new Set(isPublic ? [] : (circleIds ?? [])));
    },
    [],
  );

  const reset = useCallback(() => {
    setSelectedCircleIds(new Set());
  }, []);

  return {
    selectedCircleIds,
    outerCircleId,
    toggleCircleId,
    ensureDefaultCircleSelectionFromApiOrder,
    prefillFromSharing,
    reset,
  };
}
