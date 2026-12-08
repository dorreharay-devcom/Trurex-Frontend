import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Plus, CircleAlert } from 'lucide-react-native';
import { useAuth } from '~/features/auth/providers';
import { useRexPhotoUploadGrid } from '~/features/rex-create/hooks/useRexPhotoUploadGrid';
import { REX_MAX_PHOTOS } from '~/features/rex-create/config/photos';
import { canMovePhoto } from '~/features/rex-create/lib/photoGrid';
import PhotoArrangeBar from './photo-grid/PhotoArrangeBar';
import PhotoUploadThumb from './photo-grid/PhotoUploadThumb';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

export const REX_IMAGES_DEFAULT_BUCKET = REX_IMAGES_BUCKET;

export const PHOTO_UPLOAD_THUMB_PX = 72;

export type PhotoUploadGridProps = {
  bucket?: string;
  maxPhotos?: number;
  photos: string[];
  onChange: (paths: string[]) => void;
};

export function PhotoUploadGrid({
  bucket = REX_IMAGES_DEFAULT_BUCKET,
  maxPhotos = REX_MAX_PHOTOS,
  photos,
  onChange,
}: PhotoUploadGridProps) {
  const { user } = useAuth();
  const {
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
  } = useRexPhotoUploadGrid({
    bucket,
    userId: user?.id,
    maxPhotos,
    photos,
    onChange,
  });

  const thumb = PHOTO_UPLOAD_THUMB_PX;

  return (
    <View className="gap-2">
      <View className="flex-row flex-wrap gap-2">
        {photos.map((path, i) => (
          <PhotoUploadThumb
            key={path}
            bucket={bucket}
            path={path}
            position={i + 1}
            size={thumb}
            selected={i === selectedIndex}
            replacing={path === replacingPath}
            disabled={busy}
            onPress={() => toggleSelected(path)}
            onRemove={() => removeAt(i)}
          />
        ))}

        {uploading > 0 &&
          Array.from({ length: uploading }).map((_, i) => (
            <View
              key={`u-${i}`}
              style={{ width: thumb, height: thumb }}
              className="items-center justify-center rounded-xl border border-border bg-muted"
            >
              <ActivityIndicator color={Theme.colors.primary} />
            </View>
          ))}

        {canAdd ? (
          <Pressable
            onPress={pickAndUpload}
            style={{ width: thumb, height: thumb }}
            className="items-center justify-center rounded-xl border-2 border-dashed border-border active:border-primary/40"
            accessibilityLabel="Add photo"
          >
            <Plus size={20} color={Theme.colors.secondaryText} />
          </Pressable>
        ) : null}
      </View>

      {selectedIndex >= 0 ? (
        <PhotoArrangeBar
          showMove={photos.length > 1}
          canMoveLeft={canMovePhoto(photos.length, selectedIndex, -1)}
          canMoveRight={canMovePhoto(photos.length, selectedIndex, 1)}
          disabled={busy}
          onMoveLeft={() => moveSelected(-1)}
          onMoveRight={() => moveSelected(1)}
          onReplace={replaceSelected}
        />
      ) : null}

      {error ? (
        <View className="flex-row flex-wrap items-center gap-1">
          <CircleAlert size={14} color={Theme.colors.destructive} />
          <Text className="flex-1 text-xs text-destructive">{error}</Text>
          <Pressable onPress={clearError}>
            <Text className="text-xs text-destructive underline">Dismiss</Text>
          </Pressable>
        </View>
      ) : null}

      <Text className={cn('text-[10px] text-muted-foreground')}>
        {photos.length}/{maxPhotos} photos
      </Text>
    </View>
  );
}
