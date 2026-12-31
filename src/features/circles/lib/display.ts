import type { CircleApiRow } from '~/features/circles/types/circle';
import {
  CIRCLE_SYSTEM_KIND,
  SYSTEM_KIND_COLOR_FALLBACK,
  USER_CIRCLE_PALETTE,
} from '~/shared/config/circles';
import type { CircleDisplayRow, CircleIconKind } from '~/shared/types/circles';
import { rgbaFromHexColor } from '~/shared/lib/ui/color';
import { finiteNum, isDefined, isNonEmptyString } from '~/shared/lib/data/guards';

const HEX_COLOR = /^#([0-9A-Fa-f]{6})$/;
const SOFT_ICON_BG_ALPHA = 0.2;
const MISSING_SORT_RANK = 999;

type CircleColors = { accent: string; iconBg: string };

export function parseCircleAccentHex(row: CircleApiRow): string | null {
  const color = row.color?.trim();
  if (color && HEX_COLOR.test(color)) return color;
  const iconUrl = row.icon_url?.trim();
  if (iconUrl && HEX_COLOR.test(iconUrl)) return iconUrl;
  return null;
}

export function hexToSoftIconBackground(accentHex: string): string {
  return rgbaFromHexColor(accentHex, SOFT_ICON_BG_ALPHA);
}

const SYSTEM_KIND_ICON = new Map<string | null, CircleIconKind>([
  [CIRCLE_SYSTEM_KIND.innerCircle, 'lock'],
  [CIRCLE_SYSTEM_KIND.trusted, 'heart'],
  [CIRCLE_SYSTEM_KIND.closeFriends, 'heart'],
  [CIRCLE_SYSTEM_KIND.broaderNetwork, 'users'],
]);

export function circleIconKind(row: CircleApiRow): CircleIconKind {
  return SYSTEM_KIND_ICON.get(row.system_kind) ?? 'globe';
}

export function defaultCircleSubtitle(row: CircleApiRow): string {
  const description = row.description?.trim();
  if (description) return description;
  return row.system_kind == null ? 'Your custom circle' : '';
}

export function isUserCreatedCircle(row: CircleApiRow): boolean {
  return !isNonEmptyString(row.system_kind);
}

function systemKindFallbackAccent(row: CircleApiRow): string | undefined {
  if (!row.system_kind) return undefined;
  return SYSTEM_KIND_COLOR_FALLBACK[row.system_kind];
}

function apiCircleColors(row: CircleApiRow): CircleColors | undefined {
  const accent = parseCircleAccentHex(row) ?? systemKindFallbackAccent(row);
  if (!accent) return undefined;
  return { accent, iconBg: hexToSoftIconBackground(accent) };
}

function paletteColors(order: number): CircleColors {
  return USER_CIRCLE_PALETTE[order % USER_CIRCLE_PALETTE.length];
}

function circleColors(rows: CircleApiRow[]): CircleColors[] {
  const apiColors = rows.map(apiCircleColors);
  const paletteOrder = (index: number) =>
    apiColors.slice(0, index).filter((earlier) => earlier === undefined).length;
  return apiColors.map((colors, index) => colors ?? paletteColors(paletteOrder(index)));
}

function sortByRankThenCreated(a: CircleApiRow, b: CircleApiRow): number {
  const rankA = a.sort_rank ?? MISSING_SORT_RANK;
  const rankB = b.sort_rank ?? MISSING_SORT_RANK;
  if (rankA !== rankB) return rankA - rankB;
  return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
}

function firstBySortRank(rows: CircleApiRow[]): CircleApiRow | undefined {
  const [topRanked] = [...rows].sort(sortByRankThenCreated);
  return topRanked;
}

function isTrustedKind(row: CircleApiRow): boolean {
  return (
    row.system_kind === CIRCLE_SYSTEM_KIND.trusted ||
    row.system_kind === CIRCLE_SYSTEM_KIND.closeFriends
  );
}

function broaderNetworkCircle(rows: CircleApiRow[]): CircleApiRow | undefined {
  return firstBySortRank(
    rows.filter((row) => row.system_kind === CIRCLE_SYSTEM_KIND.broaderNetwork),
  );
}

export function broaderNetworkCircleId(rows: CircleApiRow[]): string | null {
  return broaderNetworkCircle(rows)?.id ?? null;
}

export function sortCirclesForRingStack(rows: CircleApiRow[]): CircleApiRow[] {
  const inner = firstBySortRank(
    rows.filter((row) => row.system_kind === CIRCLE_SYSTEM_KIND.innerCircle),
  );
  const trusted = firstBySortRank(rows.filter(isTrustedKind));
  const broader = broaderNetworkCircle(rows);
  const custom = rows.filter(isUserCreatedCircle).sort(sortByRankThenCreated);

  const head = [inner, trusted, ...custom].filter(isDefined);
  const tail = broader ? [broader] : [];
  const placedIds = new Set([...head, ...tail].map((row) => row.id));
  const orphans = rows.filter((row) => !placedIds.has(row.id)).sort(sortByRankThenCreated);

  return [...head, ...orphans, ...tail];
}

export function mapApiCirclesToDisplayRows(rows: CircleApiRow[]): CircleDisplayRow[] {
  const colors = circleColors(rows);
  return rows.map((row, index) => toCircleDisplayRow(row, colors[index]));
}

function toCircleDisplayRow(row: CircleApiRow, { accent, iconBg }: CircleColors): CircleDisplayRow {
  return {
    id: row.id,
    title: row.name,
    subtitle: defaultCircleSubtitle(row),
    iconKind: circleIconKind(row),
    accent,
    iconBg,
    systemKind: row.system_kind ?? null,
    memberCount: finiteNum(row.member_count, 0),
  };
}
