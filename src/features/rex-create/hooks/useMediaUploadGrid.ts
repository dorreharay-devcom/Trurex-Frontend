import { useCallback, useMemo, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import { pickLibraryAssets } from '~/shared/lib/media/libraryPicker';
import { rexMediaItems } from '~/shared/lib/media/rexMedia';
import { toastError, toastInfo } from '~/shared/lib/appToast';
import { assertOnlineForMutation } from '~/shared/lib/network/assertOnline';
import type { RexMediaItem, RexMediaKind, RexVideo } from '~/shared/types/rexMedia';
import type { MediaUploadQueue } from '~/features/rex-create/hooks/useMediaUploadQueue';
import {
  findMediaSelection,
  mediaHint,
  mediaLimitMessage,
  mediaNoun,
  moveItem,
  type MediaMoveOffset,
} from '~/features/rex-create/lib/mediaGrid';

export type MediaGridVideos = {
  items: RexVideo[];
  onChange: (videos: RexVideo[]) => void;
};

export type UseMediaUploadGridParams = {
  userId: string | undefined;
  maxItems: number;
  photos: string[];
  onPhotosChange: (paths: string[]) => void;
  videos?: MediaGridVideos;
  uploads: MediaUploadQueue;
};

const NO_VIDEOS: RexVideo[] = [];
const PHOTO_KINDS: readonly RexMediaKind[] = ['photo'];
const MEDIA_KINDS: readonly RexMediaKind[] = ['photo', 'video'];

export function useMediaUploadGrid({
  userId,
  maxItems,
  photos,
  onPhotosChange,
  videos,
  uploads,
}: UseMediaUploadGridParams) {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const videoItems = videos?.items ?? NO_VIDEOS;
  const onVideosChange = videos?.onChange;
  const kinds = videos ? MEDIA_KINDS : PHOTO_KINDS;
  const noun = mediaNoun(kinds);
  const { pending, uploading, enqueue, clearError } = uploads;

  const items = useMemo(() => rexMediaItems(photos, videoItems), [photos, videoItems]);
  const selection = useMemo(
    () => findMediaSelection(photos, videoItems, selectedPath),
    [photos, videoItems, selectedPath],
  );

  const pickAssets = useCallback(
    async (limit: number, pickKinds: readonly RexMediaKind[]) => {
      if (!assertOnlineForMutation(`Uploading ${noun}`)) return null;
      clearError();

      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          toastError('Photos', `Please allow photo library access to add ${noun}.`);
          return null;
        }
      }

      return pickLibraryAssets(limit, pickKinds);
    },
    [noun, clearError],
  );

  const pickAndUpload = useCallback(async () => {
    const remaining = maxItems - items.length;
    if (!userId || remaining <= 0) return;

    const picked = await pickAssets(remaining, kinds);
    if (!picked?.assets.length) return;
    if (picked.exceededLimit) {
      toastInfo('Limit reached', mediaLimitMessage(maxItems, kinds));
    }
    await enqueue(picked.assets, userId);
  }, [userId, maxItems, items.length, kinds, pickAssets, enqueue]);

  const moveSelected = useCallback(
    (offset: MediaMoveOffset) => {
      if (!selection) return;
      if (selection.kind === 'photo') {
        onPhotosChange(moveItem(photos, selection.index, offset));
        return;
      }
      onVideosChange?.(moveItem(videoItems, selection.index, offset));
    },
    [selection, photos, videoItems, onPhotosChange, onVideosChange],
  );

  const toggleSelected = useCallback((path: string) => {
    setSelectedPath((current) => (current === path ? null : path));
  }, []);

  const isMovable = useCallback(
    (item: RexMediaItem) => (item.kind === 'photo' ? photos.length : videoItems.length) > 1,
    [photos.length, videoItems.length],
  );

  const removeItem = useCallback(
    (item: RexMediaItem) => {
      if (item.kind === 'photo') {
        onPhotosChange(photos.filter((path) => path !== item.path));
        return;
      }
      onVideosChange?.(videoItems.filter((video) => video.path !== item.path));
    },
    [photos, videoItems, onPhotosChange, onVideosChange],
  );

  const hint = mediaHint(items.length, maxItems, kinds);

  const canAdd = items.length + pending.length < maxItems && !uploading;

  return {
    items,
    noun,
    hint,
    pending,
    pickAndUpload,
    busy: uploading,
    removeItem,
    canAdd,
    selection,
    toggleSelected,
    moveSelected,
    isMovable,
  };
}
