import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { X } from 'lucide-react-native';
import { SignedRexThumb } from '~/features/rex-create/ui/SignedRexThumb';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  bucket: string;
  path: string;
  position: number;
  size: number;
  selected: boolean;
  replacing: boolean;
  disabled: boolean;
  onPress: () => void;
  onRemove: () => void;
};

function PhotoUploadThumb({
  bucket,
  path,
  position,
  size,
  selected,
  replacing,
  disabled,
  onPress,
  onRemove,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{ width: size, height: size }}
      className="relative overflow-hidden rounded-xl border border-border bg-muted"
      accessibilityRole="button"
      accessibilityLabel={`Photo ${position}`}
      accessibilityHint="Selects the photo to move or replace it"
      accessibilityState={{ selected, disabled }}
    >
      <SignedRexThumb bucket={bucket} path={path} size={size} />
      {selected ? (
        <View
          pointerEvents="none"
          className="absolute inset-0 rounded-xl border-2 border-primary bg-primary/10"
        />
      ) : null}
      {replacing ? (
        <View className="absolute inset-0 items-center justify-center bg-foreground/40">
          <ActivityIndicator color={Theme.colors.white} />
        </View>
      ) : (
        <Pressable
          onPress={onRemove}
          disabled={disabled}
          className="absolute right-1 top-1 h-5 w-5 items-center justify-center rounded-full bg-foreground/70"
          accessibilityLabel={`Remove photo ${position}`}
        >
          <X size={12} color={Theme.colors.white} />
        </Pressable>
      )}
    </Pressable>
  );
}

export default PhotoUploadThumb;
