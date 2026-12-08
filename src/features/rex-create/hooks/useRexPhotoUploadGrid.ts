import { useCallback, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import {
  pickLibraryImages,
  type PickedLibraryImage,
} from '~/shared/lib/media/photos/imagePickerLaunch';
import { uploadLocalPickerImage } from '~/shared/lib/media/photos/storageUpload';
import { toastError, toastInfo } from '~/shared/lib/appToast';
import { assertOnlineForMutation } from '~/shared/lib/network/assertOnline';
import {
  movePhoto,
  photoLimitMessage,
  replacePhoto,
  type PhotoMoveOffset,
} from '~/features/rex-create/lib/photoGrid';

export type UseRexPhotoUploadGridParams = {
  bucket: string;
  userId: string | undefined;
  maxPhotos: number;
  photos: string[];
  onChange: (paths: string[]) => void;
};

export function useRexPhotoUploadGrid({
  bucket,
  userId,
  maxPhotos,
  photos,
  onChange,
}: UseRexPhotoUploadGridParams) {
  const [uploading, setUploading] = useState(0);
  const [replacingPath, setReplacingPath] = useState<string | null>(null);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const busy = uploading > 0 || replacingPath != null;
  const selectedIndex = selectedPath == null ? -1 : photos.indexOf(selectedPath);

  const clearError = useCallback(() => setError(null), []);

  const pickImages = useCallback(async (limit: number) => {
    if (!assertOnlineForMutation('Uploading photos')) return null;
    setError(null);

    if (Platform.OS !== 'web') {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        toastError('Photos', 'Please allow photo library access to add images.');
        return null;
      }
    }

    return pickLibraryImages(limit);
  }, []);

  const uploadImage = useCallback(
    async (asset: PickedLibraryImage, uploaderId: string) => {
      try {
        const name = asset.fileName ?? `photo-${Date.now()}.jpg`;
        return await uploadLocalPickerImage(bucket, uploaderId, asset.uri, name, asset.mimeType);
      } catch (e) {
        const err = e as Error;
        setError(err.message || 'Upload failed');
        return null;
      } finally {
        asset.dispose?.();
      }
    },
    [bucket],
  );

  const pickAndUpload = useCallback(async () => {
    const remaining = maxPhotos - photos.length;
    if (!userId || remaining <= 0) return;

    const selection = await pickImages(remaining);
    if (!selection?.images.length) return;
    if (selection.exceededLimit) {
      toastInfo('Photo limit reached', photoLimitMessage(maxPhotos));
    }

    setUploading(selection.images.length);
    const newPaths: string[] = [];

    for (const asset of selection.images) {
      const path = await uploadImage(asset, userId);
      if (path) newPaths.push(path);
      setUploading((n) => Math.max(0, n - 1));
    }

    if (newPaths.length > 0) {
      onChange([...photos, ...newPaths]);
    }
  }, [userId, maxPhotos, photos, onChange, pickImages, uploadImage]);

  const replaceSelected = useCallback(async () => {
    if (!userId || selectedPath == null || selectedIndex < 0) return;

    const selection = await pickImages(1);
    const asset = selection?.images[0];
    if (!asset) return;

    setReplacingPath(selectedPath);
    const path = await uploadImage(asset, userId);
    setReplacingPath(null);
    if (!path) return;

    onChange(replacePhoto(photos, selectedIndex, path));
    setSelectedPath(path);
  }, [userId, selectedPath, selectedIndex, photos, onChange, pickImages, uploadImage]);

  const moveSelected = useCallback(
    (offset: PhotoMoveOffset) => {
      onChange(movePhoto(photos, selectedIndex, offset));
    },
    [photos, selectedIndex, onChange],
  );

  const toggleSelected = useCallback((path: string) => {
    setSelectedPath((current) => (current === path ? null : path));
  }, []);

  const removeAt = useCallback(
    (index: number) => {
      onChange(photos.filter((_, i) => i !== index));
    },
    [photos, onChange],
  );

  const canAdd = photos.length < maxPhotos && !busy;

  return {
    pickAndUpload,
    uploading,
    replacingPath,
    busy,
    error,
    clearError,
    removeAt,
    canAdd,
    selectedIndex,
    toggleSelected,
    moveSelected,
    replaceSelected,
  };
}
