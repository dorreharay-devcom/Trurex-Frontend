import type { RefObject } from 'react';
import type { View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';
import Share from 'react-native-share';
import { PhotoLibraryAccessError } from '~/shared/lib/media/imageExportErrors';

const PNG_MIME_TYPE = 'image/png';

export function captureViewAsPng(view: RefObject<View | null>): Promise<string> {
  return captureRef(view, { format: 'png', result: 'tmpfile' });
}

export async function saveImage(uri: string): Promise<void> {
  const { granted } = await MediaLibrary.requestPermissionsAsync(true, ['photo']);
  if (!granted) throw new PhotoLibraryAccessError();
  await MediaLibrary.saveToLibraryAsync(uri);
}

type ShareImageParams = {
  uri: string;
  title: string;
  message?: string;
};

export async function shareImage({ uri, title, message }: ShareImageParams): Promise<void> {
  await Share.open({
    url: uri,
    type: PNG_MIME_TYPE,
    title,
    subject: title,
    message,
    failOnCancel: false,
  });
}
