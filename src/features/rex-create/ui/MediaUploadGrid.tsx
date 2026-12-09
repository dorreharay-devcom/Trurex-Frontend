import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Plus, CircleAlert } from 'lucide-react-native';
import { useAuth } from '~/features/auth/providers';
import {
  useMediaUploadGrid,
  type MediaGridVideos,
} from '~/features/rex-create/hooks/useMediaUploadGrid';
import type { MediaUploadQueue } from '~/features/rex-create/hooks/useMediaUploadQueue';
import { REX_MAX_MEDIA_ITEMS } from '~/features/rex-create/config/media';
import { canMoveItem } from '~/features/rex-create/lib/mediaGrid';
import MediaArrangeBar from './media-grid/MediaArrangeBar';
import MediaUploadThumb, { PendingUploadThumb } from './media-grid/MediaUploadThumb';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { Theme } from '~/shared/theme/Theme';

const THUMB_PX = 72;

export type MediaUploadGridProps = {
  bucket?: string;
  maxItems?: number;
  photos: string[];
  onPhotosChange: (paths: string[]) => void;
  videos?: MediaGridVideos;
  uploads: MediaUploadQueue;
};

export function MediaUploadGrid({
  bucket = REX_IMAGES_BUCKET,
  maxItems = REX_MAX_MEDIA_ITEMS,
  photos,
  onPhotosChange,
  videos,
  uploads,
}: MediaUploadGridProps) {
  const { user } = useAuth();
  const {
    items,
    noun,
    hint,
    pending,
    pickAndUpload,
    busy,
    removeItem,
    canAdd,
    selection,
    toggleSelected,
    moveSelected,
    isMovable,
  } = useMediaUploadGrid({
    userId: user?.id,
    maxItems,
    photos,
    onPhotosChange,
    videos,
    uploads,
  });

  return (
    <View className="gap-2">
      <View className="flex-row flex-wrap gap-2">
        {items.map((item, i) => (
          <MediaUploadThumb
            key={item.path}
            bucket={bucket}
            item={item}
            position={i + 1}
            size={THUMB_PX}
            selected={item.path === selection?.path}
            selectable={isMovable(item)}
            disabled={busy}
            onPress={() => toggleSelected(item.path)}
            onRemove={() => removeItem(item)}
          />
        ))}

        {pending.map((entry) => (
          <PendingUploadThumb
            key={entry.id}
            kind={entry.kind}
            size={THUMB_PX}
            onCancel={() => uploads.cancel(entry)}
          />
        ))}

        {canAdd ? (
          <Pressable
            onPress={pickAndUpload}
            style={{ width: THUMB_PX, height: THUMB_PX }}
            className="items-center justify-center rounded-xl border-2 border-dashed border-border active:border-primary/40"
            accessibilityRole="button"
            accessibilityLabel={`Add ${noun}`}
          >
            <Plus size={20} color={Theme.colors.secondaryText} />
          </Pressable>
        ) : null}
      </View>

      {selection && selection.count > 1 ? (
        <MediaArrangeBar
          canMoveLeft={canMoveItem(selection.count, selection.index, -1)}
          canMoveRight={canMoveItem(selection.count, selection.index, 1)}
          disabled={busy}
          onMoveLeft={() => moveSelected(-1)}
          onMoveRight={() => moveSelected(1)}
        />
      ) : null}

      {uploads.error ? (
        <View className="flex-row flex-wrap items-center gap-1">
          <CircleAlert size={14} color={Theme.colors.destructive} />
          <Text className="flex-1 text-xs text-destructive">{uploads.error}</Text>
          <Pressable onPress={uploads.clearError}>
            <Text className="text-xs text-destructive underline">Dismiss</Text>
          </Pressable>
        </View>
      ) : null}

      <Text className="text-xs text-muted-foreground">{hint}</Text>
    </View>
  );
}
