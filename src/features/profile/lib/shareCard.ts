export const SHARE_CARD_SIZE = { width: 360, height: 640 } as const;

const PREVIEW_MIN_WIDTH = 150;
const PREVIEW_MAX_WIDTH = 240;
const SHEET_SIDE_GUTTER = 88;
const SHEET_CHROME_HEIGHT = 260;

type Size = { width: number; height: number };
type VerticalInsets = { top: number; bottom: number };

export function shareCardPreviewWidth(window: Size, insets: VerticalInsets): number {
  const byWidth = window.width - SHEET_SIDE_GUTTER;
  const freeHeight = window.height - insets.top - insets.bottom - SHEET_CHROME_HEIGHT;
  const byHeight = (freeHeight * SHARE_CARD_SIZE.width) / SHARE_CARD_SIZE.height;
  const fitted = Math.min(PREVIEW_MAX_WIDTH, byWidth, byHeight);
  return Math.round(Math.max(PREVIEW_MIN_WIDTH, fitted));
}

export function shareCardPreviewHeight(previewWidth: number): number {
  return Math.round((previewWidth * SHARE_CARD_SIZE.height) / SHARE_CARD_SIZE.width);
}

export function shareCardScale(previewWidth: number): number {
  return previewWidth / SHARE_CARD_SIZE.width;
}

export function shareLinkLabel(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
