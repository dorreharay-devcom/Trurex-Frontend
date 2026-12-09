import type { CircleDisplayRow } from '~/shared/types/circles';

export function effectiveCirclesAfterLoadError(
  loadError: boolean,
  circles: CircleDisplayRow[],
): CircleDisplayRow[] {
  return loadError ? [] : circles;
}

export function partitionPublicAndPrivateRings(rows: CircleDisplayRow[]): {
  publicCircle: CircleDisplayRow | undefined;
  ringsInnerToBroader: CircleDisplayRow[];
} {
  if (rows.length === 0) return { publicCircle: undefined, ringsInnerToBroader: [] };
  const publicCircle = rows[rows.length - 1]!;
  const ringsInnerToBroader = rows.slice(0, -1);
  return { publicCircle, ringsInnerToBroader };
}

export function circleFooterSubtitle(c: CircleDisplayRow): string {
  if (c.systemKind === 'broader_network') return 'Visible to anyone on TruRex';
  const n = c.memberCount;
  return `${n} ${n === 1 ? 'member' : 'members'}`;
}
