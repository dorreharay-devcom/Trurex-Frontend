import { fetchUriAsBlob } from '~/shared/lib/media/photos/storageUpload';
import type { LocalImage, LocalVideo, VideoUploadBody } from './videoUpload';
const FIRST_FRAME_SEC = 0.05;
const JPEG_QUALITY = 0.85;
const THUMBNAIL_TIMEOUT_MS = 15_000;

const VIDEO_UNREADABLE_MESSAGE = "This video can't be played in your browser. Try an MP4 video.";

function captureFrame(video: HTMLVideoElement): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error(VIDEO_UNREADABLE_MESSAGE))),
      'image/jpeg',
      JPEG_QUALITY,
    );
  });
}

function loadFirstFrame(video: HTMLVideoElement, videoUri: string): Promise<void> {
  return new Promise((resolve, reject) => {
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.onloadeddata = () => {
      video.currentTime = Math.min(FIRST_FRAME_SEC, video.duration || 0);
    };
    video.onseeked = () => resolve();
    video.onerror = () => reject(new Error(VIDEO_UNREADABLE_MESSAGE));
    video.src = videoUri;
  });
}

function rejectAfterTimeout(): { promise: Promise<never>; cancel: () => void } {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const promise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(VIDEO_UNREADABLE_MESSAGE)), THUMBNAIL_TIMEOUT_MS);
  });
  return { promise, cancel: () => clearTimeout(timer) };
}

export async function createVideoThumbnail(videoUri: string): Promise<LocalImage> {
  const video = document.createElement('video');
  const timeout = rejectAfterTimeout();
  try {
    await Promise.race([loadFirstFrame(video, videoUri), timeout.promise]);
    const uri = URL.createObjectURL(await captureFrame(video));
    return { uri, dispose: () => URL.revokeObjectURL(uri) };
  } finally {
    timeout.cancel();
    video.removeAttribute('src');
    video.load();
  }
}

export async function compressVideoForUpload(video: LocalVideo): Promise<LocalVideo> {
  return video;
}

export async function prepareVideoUploadBody(uri: string): Promise<VideoUploadBody> {
  const body = await fetchUriAsBlob(uri);
  return { body, size: body.size };
}
