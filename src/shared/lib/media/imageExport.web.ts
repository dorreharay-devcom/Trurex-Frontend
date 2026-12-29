import type { RefObject } from 'react';
import type { View } from 'react-native';
import { domToPng } from 'modern-screenshot';

const IMAGE_FILE_NAME = 'trurex-profile.png';
const CAPTURE_SCALE = 3;

export async function captureViewAsPng(view: RefObject<View | null>): Promise<string> {
  const element = view.current as unknown as HTMLElement | null;
  if (!element) throw new Error('Nothing to capture');
  return domToPng(element, {
    width: element.offsetWidth,
    height: element.offsetHeight,
    scale: CAPTURE_SCALE,
  });
}

export async function saveImage(uri: string): Promise<void> {
  const anchor = document.createElement('a');
  anchor.href = uri;
  anchor.download = IMAGE_FILE_NAME;
  anchor.click();
}
