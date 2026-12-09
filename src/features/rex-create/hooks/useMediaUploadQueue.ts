import { useCallback, useState, type Dispatch, type SetStateAction } from 'react';
import type { PickedLibraryAsset } from '~/shared/lib/media/libraryPicker';
import { uploadLocalPickerImage } from '~/shared/lib/media/photos/storageUpload';
import { unlessAborted, uploadRexVideo } from '~/shared/lib/media/videos/videoUpload';
import type { RexMediaKind, RexVideo } from '~/shared/types/rexMedia';

export type PendingUpload = {
  id: string;
  kind: RexMediaKind;
  controller: AbortController;
};

type UploadedMedia = { kind: 'photo'; path: string } | { kind: 'video'; video: RexVideo };

type Params = {
  bucket: string;
  setPhotos: Dispatch<SetStateAction<string[]>>;
  setVideos?: Dispatch<SetStateAction<RexVideo[]>>;
};

export type MediaUploadQueue = ReturnType<typeof useMediaUploadQueue>;

function pendingUpload(asset: PickedLibraryAsset): PendingUpload {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    kind: asset.kind,
    controller: new AbortController(),
  };
}

export function useMediaUploadQueue({ bucket, setPhotos, setVideos }: Params) {
  const [pending, setPending] = useState<PendingUpload[]>([]);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const runUpload = useCallback(
    async (
      asset: PickedLibraryAsset,
      userId: string,
      signal: AbortSignal,
    ): Promise<UploadedMedia | null> => {
      try {
        if (asset.kind === 'video') {
          return { kind: 'video', video: await uploadRexVideo(userId, asset, signal) };
        }
        const name = asset.fileName ?? `photo-${Date.now()}.jpg`;
        const path = await uploadLocalPickerImage(bucket, userId, asset.uri, name, asset.mimeType);
        return { kind: 'photo', path };
      } catch (e) {
        if (!signal.aborted) setError((e as Error).message || 'Upload failed');
        return null;
      } finally {
        asset.dispose?.();
      }
    },
    [bucket],
  );

  const commit = useCallback(
    (media: UploadedMedia) => {
      if (media.kind === 'photo') {
        setPhotos((current) => [...current, media.path]);
        return;
      }
      setVideos?.((current) => [...current, media.video]);
    },
    [setPhotos, setVideos],
  );

  const enqueue = useCallback(
    async (assets: PickedLibraryAsset[], userId: string) => {
      const entries = assets.map(pendingUpload);
      setError(null);
      setPending((current) => [...current, ...entries]);

      for (const [index, asset] of assets.entries()) {
        const { id, controller } = entries[index]!;
        const media = controller.signal.aborted
          ? null
          : await unlessAborted(runUpload(asset, userId, controller.signal), controller.signal);
        if (controller.signal.aborted) asset.dispose?.();
        setPending((current) => current.filter((entry) => entry.id !== id));
        if (media) commit(media);
      }
    },
    [runUpload, commit],
  );

  const cancel = useCallback((entry: PendingUpload) => {
    entry.controller.abort();
    setPending((current) => current.filter(({ id }) => id !== entry.id));
  }, []);

  return { pending, uploading: pending.length > 0, error, clearError, enqueue, cancel };
}
