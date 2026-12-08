import {
  VIEWER_BAR_HEIGHT,
  VIEWER_BAR_TOP_GAP,
  VIEWER_PHOTO_TOP_GAP,
} from '~/features/rex-detail/config/photoViewer';
import type { ViewerPhoto, ZoomState } from '~/features/rex-detail/types/photoViewer';

type Size = { width: number; height: number };
type Point = { x: number; y: number };
type VerticalInsets = { top: number; bottom: number };

const SWIPE_DISTANCE_RATIO = 0.25;
const SWIPE_VELOCITY = 500;
const EDGE_RESISTANCE = 0.25;
const MAX_ZOOM = 4;
const DOUBLE_TAP_ZOOM = 2.5;
const ZOOM_RESISTANCE = 0.3;
const ZOOMED_THRESHOLD = 1.01;

export function clampPhotoIndex(index: number, count: number): number {
  return Math.min(Math.max(index, 0), Math.max(count - 1, 0));
}

export function swipeTargetIndex({
  index,
  count,
  translationX,
  velocityX,
  width,
}: {
  index: number;
  count: number;
  translationX: number;
  velocityX: number;
  width: number;
}): number {
  const flicked = Math.abs(velocityX) > SWIPE_VELOCITY;
  const dragged = width > 0 && Math.abs(translationX) > width * SWIPE_DISTANCE_RATIO;
  if (!flicked && !dragged) return clampPhotoIndex(index, count);
  const direction = Math.sign(flicked ? velocityX : translationX);
  return clampPhotoIndex(index - direction, count);
}

export function resistOverscroll(position: number, maxIndex: number): number {
  'worklet';
  if (position < 0) return position * EDGE_RESISTANCE;
  if (position > maxIndex) return maxIndex + (position - maxIndex) * EDGE_RESISTANCE;
  return position;
}

function hasKnownAspectRatio(aspectRatio: number | undefined): aspectRatio is number {
  'worklet';
  return aspectRatio != null && Number.isFinite(aspectRatio) && aspectRatio > 0;
}

export function containedPhotoFrame(container: Size, aspectRatio: number) {
  'worklet';
  const fitsWidth = aspectRatio >= container.width / container.height;
  const width = fitsWidth ? container.width : container.height * aspectRatio;
  const height = fitsWidth ? container.width / aspectRatio : container.height;
  return {
    x: (container.width - width) / 2,
    y: (container.height - height) / 2,
    width,
    height,
  };
}

export function viewerPhotoArea(screen: Size, insets: VerticalInsets) {
  const top = insets.top + VIEWER_BAR_TOP_GAP + VIEWER_BAR_HEIGHT + VIEWER_PHOTO_TOP_GAP;
  return { top, height: Math.max(0, screen.height - top - insets.bottom) };
}

export function isOutsidePhoto(
  point: Point,
  container: Size,
  aspectRatio: number | undefined,
): boolean {
  if (!hasKnownAspectRatio(aspectRatio)) return false;
  if (container.width <= 0 || container.height <= 0) return false;
  const frame = containedPhotoFrame(container, aspectRatio);
  return (
    point.x < frame.x ||
    point.x > frame.x + frame.width ||
    point.y < frame.y ||
    point.y > frame.y + frame.height
  );
}

export function isZoomedScale(scale: number): boolean {
  'worklet';
  return scale > ZOOMED_THRESHOLD;
}

export function resistZoom(scale: number): number {
  'worklet';
  if (scale < 1) return 1 - (1 - scale) * ZOOM_RESISTANCE;
  if (scale > MAX_ZOOM) return MAX_ZOOM + (scale - MAX_ZOOM) * ZOOM_RESISTANCE;
  return scale;
}

export function clampOffset(offset: number, bound: number): number {
  'worklet';
  return Math.min(Math.max(offset, -bound), bound);
}

export function zoomPanBounds(area: Size, aspectRatio: number | undefined, scale: number) {
  'worklet';
  const content = hasKnownAspectRatio(aspectRatio) ? containedPhotoFrame(area, aspectRatio) : area;
  return {
    x: Math.max(0, (content.width * scale - area.width) / 2),
    y: Math.max(0, (content.height * scale - area.height) / 2),
  };
}

export function pinchOffset({
  focal,
  startFocal,
  startOffset,
  startScale,
  scale,
}: {
  focal: number;
  startFocal: number;
  startOffset: number;
  startScale: number;
  scale: number;
}): number {
  'worklet';
  return focal - (scale * (startFocal - startOffset)) / startScale;
}

export function settledPinchZoom(
  zoom: ZoomState,
  area: Size,
  aspectRatio: number | undefined,
): ZoomState {
  'worklet';
  const scale = Math.min(Math.max(zoom.scale, 1), MAX_ZOOM);
  if (!isZoomedScale(scale)) return { scale: 1, x: 0, y: 0 };
  const bounds = zoomPanBounds(area, aspectRatio, scale);
  const ratio = scale / zoom.scale;
  return {
    scale,
    x: clampOffset(zoom.x * ratio, bounds.x),
    y: clampOffset(zoom.y * ratio, bounds.y),
  };
}

export function doubleTapZoom(
  currentScale: number,
  focal: Point,
  area: Size,
  aspectRatio: number | undefined,
): ZoomState {
  'worklet';
  if (isZoomedScale(currentScale)) return { scale: 1, x: 0, y: 0 };
  const bounds = zoomPanBounds(area, aspectRatio, DOUBLE_TAP_ZOOM);
  return {
    scale: DOUBLE_TAP_ZOOM,
    x: clampOffset(focal.x * (1 - DOUBLE_TAP_ZOOM), bounds.x),
    y: clampOffset(focal.y * (1 - DOUBLE_TAP_ZOOM), bounds.y),
  };
}

export function viewerPhotosFromPaths(paths: readonly string[]): ViewerPhoto[] {
  return paths.map((storagePath) => ({ storagePath }));
}

export function rexHeroViewerPhotos({
  galleryPaths,
  coverPath,
  coverHttp,
}: {
  galleryPaths: readonly string[];
  coverPath: string | null;
  coverHttp: string | null;
}): ViewerPhoto[] {
  if (galleryPaths.length > 0) return viewerPhotosFromPaths(galleryPaths);
  if (coverPath || coverHttp) return [{ storagePath: coverPath, remoteUri: coverHttp }];
  return [];
}
