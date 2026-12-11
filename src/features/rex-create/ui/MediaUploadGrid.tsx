import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Plus, CircleAlert, ImagePlus } from 'lucide-react-native';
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

const COLUMNS = 3;
const GAP_PX = 8;

function emptyTitle(maxItems: number, withVideos: boolean): string {
  if (withVideos) return 'Add photos or videos';
  return maxItems === 1 ? 'Add a photo' : 'Add photos';
}

function EmptyDropzone({
  title,
  hint,
  onPress,
}: {
  title: string;
  hint: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      className="items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-card px-6 py-10 active:opacity-80"
    >
      <View className="h-14 w-14 items-center justify-center rounded-full bg-accent">
        <ImagePlus size={24} color={Theme.colors.accentForeground} />
      </View>
      <View className="items-center gap-1">
        <Text className="text-base font-semibold text-foreground">{title}</Text>
        <Text className="text-center text-sm text-muted-foreground">{hint}</Text>
      </View>
    </Pressable>
  );
}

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
  const [width, setWidth] = useState(0);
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

  const thumbPx = Math.floor((width - GAP_PX * (COLUMNS - 1)) / COLUMNS);
  const isEmpty = items.length === 0 && pending.length === 0;
  const coverHint = maxItems > 1 ? ' The first one is the cover.' : '';

  return (
    <View className="gap-3" onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {isEmpty && canAdd ? (
        <EmptyDropzone
          title={emptyTitle(maxItems, videos != null)}
          hint={`${hint}${coverHint}`}
          onPress={pickAndUpload}
        />
      ) : null}

      {!isEmpty && thumbPx > 0 ? (
        <View className="flex-row flex-wrap" style={{ gap: GAP_PX }}>
          {items.map((item, i) => (
            <MediaUploadThumb
              key={item.path}
              bucket={bucket}
              item={item}
              position={i + 1}
              size={thumbPx}
              cover={maxItems > 1 && i === 0}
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
              size={thumbPx}
              onCancel={() => uploads.cancel(entry)}
            />
          ))}

          {canAdd ? (
            <Pressable
              onPress={pickAndUpload}
              style={{ width: thumbPx, height: thumbPx }}
              className="items-center justify-center gap-1 rounded-xl border-2 border-dashed border-border bg-card active:opacity-80"
              accessibilityRole="button"
              accessibilityLabel={`Add ${noun}`}
            >
              <Plus size={22} color={Theme.colors.secondaryText} />
              <Text className="text-xs font-medium text-muted-foreground">Add</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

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

      {isEmpty ? null : (
        <Text className="text-xs text-muted-foreground">
          {items.length > 1 ? `${hint} · Tap one to move it` : hint}
        </Text>
      )}
    </View>
  );
}
