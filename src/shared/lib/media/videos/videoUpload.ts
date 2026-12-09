import { Backend } from '~/shared/api/client';
import { REX_IMAGES_BUCKET, REX_VIDEOS_BUCKET } from '~/shared/config/app';
import { throwRpcIfFailed } from '~/shared/lib/errors/restriction';
import { generateUserStoragePath } from '~/shared/lib/media/photos/photoUtils';
import { uploadLocalPickerImage } from '~/shared/lib/media/photos/storageUpload';
import type { PickedLibraryAsset } from '~/shared/lib/media/libraryPicker';
import type { RexVideo } from '~/shared/types/rexMedia';
import {
  compressVideoForUpload,
  createVideoThumbnail,
  prepareVideoUploadBody,
} from './videoProcessing';

export type LocalVideo = {
  uri: string;
  mimeType: string | null;
  dispose?: () => void;
};

export type LocalImage = {
  uri: string;
  dispose?: () => void;
};

export type VideoUploadBody = {
  body: Blob | FormData;
  size: number;
};

export const REX_VIDEO_MAX_MB = 100;

const REX_VIDEO_MAX_BYTES = REX_VIDEO_MAX_MB * 1024 * 1024;

const VIDEO_EXTENSIONS: Record<string, string> = {
  'video/mp4': 'mp4',
  'video/quicktime': 'mov',
};

export const VIDEO_FORMAT_MESSAGE = 'Only MP4 and MOV videos can be added.';

export const VIDEO_TOO_LARGE_MESSAGE = `This video is over ${REX_VIDEO_MAX_MB} MB. Try a shorter clip.`;

const UPLOAD_CANCELLED_MESSAGE = 'Upload cancelled';

function throwIfAborted(signal: AbortSignal): void {
  if (signal.aborted) throw new Error(UPLOAD_CANCELLED_MESSAGE);
}

export function unlessAborted<T>(work: Promise<T>, signal: AbortSignal): Promise<T | null> {
  return new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => resolve(null), { once: true });
    work.then(resolve, reject);
  });
}

async function uploadPreparedVideo(
  userId: string,
  video: LocalVideo,
  signal: AbortSignal,
): Promise<RexVideo> {
  const contentType = video.mimeType ?? '';
  const extension = VIDEO_EXTENSIONS[contentType];
  if (!extension) throw new Error(VIDEO_FORMAT_MESSAGE);

  const fileName = `video.${extension}`;
  const { body, size } = await prepareVideoUploadBody(video.uri, fileName, contentType);
  if (size > REX_VIDEO_MAX_BYTES) throw new Error(VIDEO_TOO_LARGE_MESSAGE);

  const thumbnail = await createVideoThumbnail(video.uri);
  try {
    throwIfAborted(signal);
    const path = generateUserStoragePath(userId, fileName);
    const { error } = await Backend.storage
      .from(REX_VIDEOS_BUCKET)
      .upload(path, body, { contentType, upsert: false });
    throwRpcIfFailed({ data: null, error });

    const thumbnail_path = await uploadLocalPickerImage(
      REX_IMAGES_BUCKET,
      userId,
      thumbnail.uri,
      'thumbnail.jpg',
      'image/jpeg',
    );
    return { path, thumbnail_path };
  } finally {
    thumbnail.dispose?.();
  }
}

export async function uploadRexVideo(
  userId: string,
  asset: PickedLibraryAsset,
  signal: AbortSignal,
): Promise<RexVideo> {
  const video = await compressVideoForUpload(
    { uri: asset.uri, mimeType: asset.mimeType ?? null },
    signal,
  );
  try {
    return await uploadPreparedVideo(userId, video, signal);
  } finally {
    video.dispose?.();
  }
}
