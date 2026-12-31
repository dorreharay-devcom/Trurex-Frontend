import type { CategorySubcategoryConfig } from '~/features/rex-create/types/categoryCreateConfig';
import { CATEGORY_ICON_FALLBACK, type DbCategoryRow } from '~/shared/api/categories';
import { CREATE_REC_MODAL_MAX_W } from '~/features/rex-create/config/layout';

export type CategoryPickerTile = {
  id: string;
  label: string;
  emoji: string;
};

export function getRexCategoryApiCode(categoryCode: string | null): string | null {
  const c = categoryCode?.trim();
  return c || null;
}

export function categoryRowToPickerTile(row: DbCategoryRow): CategoryPickerTile {
  const icon = row.icon?.trim();
  return {
    id: row.code,
    label: row.display_name,
    emoji: icon && icon.length > 0 ? icon : CATEGORY_ICON_FALLBACK,
  };
}

export type RexSubcategoryOption = {
  code: string;
  label: string;
  icon: string | null;
  ratingCount: number;
  questionCount: number;
};

export function mapSubcategoriesFromConfig(
  subcategories: CategorySubcategoryConfig[],
): RexSubcategoryOption[] {
  return subcategories.map((s) => ({
    code: s.code,
    label: s.display_name,
    icon: s.icon?.trim() || null,
    ratingCount: s.rating_dimensions.length,
    questionCount: s.questions.length,
  }));
}

export type CategoryGridConfig = {
  numColumns: number;
  gap: number;
  tileWidth: number;
  tile: {
    minHeight: number;
    paddingHorizontal: number;
    paddingVertical: number;
  };
  emoji: {
    fontSize: number;
    marginBottom: number;
  };
  label: {
    fontSize: number;
    lineHeight: number;
    numberOfLines: number;
  };
};

export const categoryGridRules = {
  contentHorizontalPadding: 16,
  columnGap: 10,
  columns: { min: 2, max: 4, minTileWidthPx: 92 },
  tileMinHeight: { widthFactor: 0.88, minPx: 88, maxPx: 132 },
  emoji: { widthFactor: 0.2, minPx: 22, maxPx: 34 },
  labelFont: { widthFactor: 0.074, minPx: 10, maxPx: 12.75, lineHeightFactor: 1.32 },
  paddingH: { widthFactor: 0.052, minPx: 6, maxPx: 12 },
  paddingV: { widthFactor: 0.062, minPx: 6, maxPx: 14 },
  emojiLabelGap: { widthFactor: 0.04, minPx: 6, maxPx: 10 },
  labelLines: { min: 3, max: 6 },
} as const;

type TileScaledSize = { widthFactor: number; minPx: number; maxPx: number };

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function sizeForTile(tileWidth: number, size: TileScaledSize): number {
  return clamp(tileWidth * size.widthFactor, size.minPx, size.maxPx);
}

function roundedSizeForTile(tileWidth: number, size: TileScaledSize): number {
  return Math.round(sizeForTile(tileWidth, size));
}

function gridInnerWidth(windowWidth: number): number {
  const modalWidth = Math.min(windowWidth, CREATE_REC_MODAL_MAX_W);
  return Math.max(0, modalWidth - categoryGridRules.contentHorizontalPadding * 2);
}

function tileWidthFor(innerWidth: number, columnCount: number): number {
  return (innerWidth - categoryGridRules.columnGap * (columnCount - 1)) / columnCount;
}

function columnCountFor(innerWidth: number): number {
  const { columns } = categoryGridRules;
  const columnCountsToTry = Array.from(
    { length: columns.max - columns.min + 1 },
    (_, index) => columns.max - index,
  );
  return (
    columnCountsToTry.find((count) => tileWidthFor(innerWidth, count) >= columns.minTileWidthPx) ??
    columns.min
  );
}

function tileLayout(tileWidth: number): CategoryGridConfig['tile'] {
  const { tileMinHeight, paddingH, paddingV } = categoryGridRules;
  return {
    minHeight: roundedSizeForTile(tileWidth, tileMinHeight),
    paddingHorizontal: roundedSizeForTile(tileWidth, paddingH),
    paddingVertical: roundedSizeForTile(tileWidth, paddingV),
  };
}

function emojiLayout(tileWidth: number): CategoryGridConfig['emoji'] {
  const { emoji, emojiLabelGap } = categoryGridRules;
  return {
    fontSize: roundedSizeForTile(tileWidth, emoji),
    marginBottom: roundedSizeForTile(tileWidth, emojiLabelGap),
  };
}

function labelRoom(tile: CategoryGridConfig['tile'], emoji: CategoryGridConfig['emoji']): number {
  return tile.minHeight - tile.paddingVertical * 2 - emoji.fontSize - emoji.marginBottom;
}

function labelLayout(tileWidth: number, room: number): CategoryGridConfig['label'] {
  const { labelFont, labelLines } = categoryGridRules;
  const fontSize = sizeForTile(tileWidth, labelFont);
  const lineHeight = Math.round(fontSize * labelFont.lineHeightFactor);
  return {
    fontSize,
    lineHeight,
    numberOfLines: clamp(Math.floor(room / lineHeight), labelLines.min, labelLines.max),
  };
}

export function getCategoryGridConfig(windowWidth: number): CategoryGridConfig {
  const innerWidth = gridInnerWidth(windowWidth);
  const numColumns = columnCountFor(innerWidth);
  const tileWidth = tileWidthFor(innerWidth, numColumns);
  const tile = tileLayout(tileWidth);
  const emoji = emojiLayout(tileWidth);
  return {
    numColumns,
    gap: categoryGridRules.columnGap,
    tileWidth,
    tile,
    emoji,
    label: labelLayout(tileWidth, labelRoom(tile, emoji)),
  };
}
