import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { X } from 'lucide-react-native';
import { SignedRexThumb } from '~/features/rex-create/ui/SignedRexThumb';
import { VideoBadge } from '~/shared/ui/media/VideoBadge';
import { rexMediaPreviewPath } from '~/shared/lib/media/rexMedia';
import { Theme } from '~/shared/theme/Theme';
import type { RexMediaItem, RexMediaKind } from '~/shared/types/rexMedia';

type CornerButtonProps = {
  label: string;
  disabled?: boolean;
  onPress: () => void;
};

function CornerButton({ label, disabled, onPress }: CornerButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      className="absolute right-1 top-1 h-5 w-5 items-center justify-center rounded-full bg-foreground/70"
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <X size={12} color={Theme.colors.white} />
    </Pressable>
  );
}

type PendingProps = {
  kind: RexMediaKind;
  size: number;
  onCancel: () => void;
};

export function PendingUploadThumb({ kind, size, onCancel }: PendingProps) {
  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center rounded-xl border border-border bg-muted"
      accessibilityLabel={`Uploading ${kind}`}
    >
      <ActivityIndicator color={Theme.colors.primary} />
      <CornerButton label={`Cancel ${kind} upload`} onPress={onCancel} />
    </View>
  );
}

type Props = {
  bucket: string;
  item: RexMediaItem;
  position: number;
  size: number;
  selected: boolean;
  selectable: boolean;
  cover?: boolean;
  disabled: boolean;
  onPress: () => void;
  onRemove: () => void;
};

function MediaUploadThumb({
  bucket,
  item,
  position,
  size,
  selected,
  selectable,
  cover = false,
  disabled,
  onPress,
  onRemove,
}: Props) {
  const label = `${item.kind === 'video' ? 'Video' : 'Photo'} ${position}`;

  return (
    <View
      style={{ width: size, height: size }}
      className="relative overflow-hidden rounded-xl border border-border bg-muted"
    >
      <Pressable
        onPress={onPress}
        disabled={disabled || !selectable}
        className="absolute inset-0"
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={`Selects the ${item.kind} to move it`}
        accessibilityState={{ selected, disabled: disabled || !selectable }}
      >
        <SignedRexThumb bucket={bucket} path={rexMediaPreviewPath(item)} size={size} />
        {item.kind === 'video' ? <VideoBadge size={24} /> : null}
        {cover ? (
          <View
            pointerEvents="none"
            className="absolute bottom-1.5 left-1.5 rounded-full bg-black/55 px-2 py-0.5"
          >
            <Text className="text-[10px] font-semibold text-white">Cover</Text>
          </View>
        ) : null}
        {selected ? (
          <View
            pointerEvents="none"
            className="absolute inset-0 rounded-xl border-2 border-primary bg-primary/10"
          />
        ) : null}
      </Pressable>
      <CornerButton
        label={`Remove ${label.toLowerCase()}`}
        disabled={disabled}
        onPress={onRemove}
      />
    </View>
  );
}

export default MediaUploadThumb;
