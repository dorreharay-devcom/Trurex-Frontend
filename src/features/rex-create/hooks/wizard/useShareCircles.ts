import { useCallback, useMemo, useState } from 'react';
import { useMyCircles } from '~/features/circles/hooks/data/useMyCircles';
import { broaderNetworkCircleId } from '~/features/circles/lib/display';
import {
  circleSelectionFromEditRow,
  keepKnownCircleIds,
  PUBLIC_CIRCLE_KEY,
} from '~/features/rex-create/lib/sharing';
import { REX_VISIBILITY } from '~/shared/config/rexVisibility';
import type { CircleDisplayRow } from '~/shared/types/circles';
import type { RexForEditRow } from '~/features/rex-create/types/rexForEdit';

export function useShareCircles() {
  const { data: myCircles } = useMyCircles(true);
  const publicCircleId = useMemo(() => broaderNetworkCircleId(myCircles ?? []), [myCircles]);
  const [selectedCircleIds, setSelectedCircleIds] = useState<Set<string>>(() => new Set());
  const [privateRex, setPrivateRexState] = useState(false);

  const toggleCircleId = useCallback(
    (id: string) => {
      setSelectedCircleIds((prev) => {
        if (id === PUBLIC_CIRCLE_KEY || id === publicCircleId) {
          return prev.has(id) ? new Set() : new Set([id]);
        }
        const next = new Set(prev);
        next.delete(PUBLIC_CIRCLE_KEY);
        if (publicCircleId) next.delete(publicCircleId);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [publicCircleId],
  );

  const setPrivateRex = useCallback((selected: boolean) => {
    setPrivateRexState(selected);
    if (selected) setSelectedCircleIds(new Set());
  }, []);

  const ensureDefaultCircleSelectionFromApiOrder = useCallback(
    (rows: CircleDisplayRow[]) => {
      if (!rows.length) return;
      const defaultId = publicCircleId ?? rows[rows.length - 1]!.id;
      const knownIds = new Set(rows.map((r) => r.id));
      setSelectedCircleIds((prev) => {
        const kept = keepKnownCircleIds(prev, knownIds);
        if (kept.has(PUBLIC_CIRCLE_KEY)) {
          const next = new Set(kept);
          next.delete(PUBLIC_CIRCLE_KEY);
          next.add(defaultId);
          return next;
        }
        if (kept.size === 0) return new Set([defaultId]);
        return kept;
      });
    },
    [publicCircleId],
  );

  const prefillFromEditRow = useCallback(
    (row: RexForEditRow) => {
      setSelectedCircleIds(circleSelectionFromEditRow(row, publicCircleId));
      setPrivateRexState(row.visibility === REX_VISIBILITY.private);
    },
    [publicCircleId],
  );

  const reset = useCallback(() => {
    setSelectedCircleIds(new Set());
    setPrivateRexState(false);
  }, []);

  const hydrateFromDraft = useCallback(
    (draft: { selectedCircleIds: string[]; privateRex: boolean }) => {
      setSelectedCircleIds(new Set(draft.selectedCircleIds));
      setPrivateRexState(draft.privateRex);
    },
    [],
  );

  return {
    selectedCircleIds,
    publicCircleId,
    privateRex,
    setPrivateRex,
    toggleCircleId,
    ensureDefaultCircleSelectionFromApiOrder,
    prefillFromEditRow,
    hydrateFromDraft,
    reset,
  };
}
