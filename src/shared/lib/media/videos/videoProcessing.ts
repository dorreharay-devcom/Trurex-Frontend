import { File } from 'expo-file-system';
import { getThumbnailAsync } from 'expo-video-thumbnails';
import { Video } from 'react-native-compressor';
import type { LocalImage, LocalVideo, VideoUploadBody } from './videoUpload';

const MP4_CONTENT_TYPE = 'video/mp4';

function asFileUri(path: string): string {
  return /^[a-z][a-z0-9+.-]*:/i.test(path) ? path : `file://${path}`;
}

function deleteLocalFile(uri: string): void {
  const file = new File(uri);
  if (file.exists) file.delete();
}

function cancelOnAbort(signal: AbortSignal) {
  return (cancellationId: string) => {
    if (signal.aborted) {
      Video.cancelCompression(cancellationId);
      return;
    }
    signal.addEventListener('abort', () => Video.cancelCompression(cancellationId), { once: true });
  };
}

export async function compressVideoForUpload(
  video: LocalVideo,
  signal: AbortSignal,
): Promise<LocalVideo> {
  const compressed = await Video.compress(video.uri, {
    compressionMethod: 'auto',
    getCancellationId: cancelOnAbort(signal),
  });
  const uri = asFileUri(compressed);
  if (uri === video.uri) return video;
  return { uri, mimeType: MP4_CONTENT_TYPE, dispose: () => deleteLocalFile(uri) };
}

export async function createVideoThumbnail(videoUri: string): Promise<LocalImage> {
  const { uri } = await getThumbnailAsync(videoUri, { time: 0, quality: 0.85 });
  return { uri, dispose: () => deleteLocalFile(uri) };
}

export async function prepareVideoUploadBody(
  uri: string,
  fileName: string,
  contentType: string,
): Promise<VideoUploadBody> {
  const body = new FormData();
  body.append('', { uri, name: fileName, type: contentType } as unknown as Blob);
  return { body, size: new File(uri).size };
}
