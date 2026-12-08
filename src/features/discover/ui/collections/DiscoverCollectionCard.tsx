import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { COLLECTION_FALLBACK_GRADIENT_COLORS } from '~/features/collections/ui/CollectionCard';
import type { DiscoverCollectionRow } from '~/features/discover/api/types';

const CARD_ASPECT = 16 / 9;
const SCRIM_COLORS = ['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)'] as const;
const SCRIM_LOCATIONS = [0, 0.45, 1] as const;

type Props = {
  collection: DiscoverCollectionRow;
  onPress?: () => void;
};

function DiscoverCollectionCard({ collection, onPress }: Props) {
  const imagePath = collection.cover_image_path ?? collection.first_rex_photo_path;
  const owner = collection.owner_display_name || `@${collection.owner_handle}`;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${collection.display_name}, ${collection.rex_count} rex, curated by ${owner}`}
      className="w-full overflow-hidden rounded-2xl bg-muted"
      style={{ aspectRatio: CARD_ASPECT }}
    >
      <LinearGradient
        colors={COLLECTION_FALLBACK_GRADIENT_COLORS}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {imagePath ? (
        <SignedStorageImage
          bucket={REX_IMAGES_BUCKET}
          storagePath={imagePath}
          className="absolute inset-0"
          contentFit="cover"
          skeletonUntilLoaded
        />
      ) : null}
      <LinearGradient
        colors={SCRIM_COLORS}
        locations={SCRIM_LOCATIONS}
        style={StyleSheet.absoluteFill}
      />

      <View className="flex-1 justify-between p-4">
        <View className="flex-row items-start justify-between gap-2">
          <View className="rounded-full bg-black/40 px-2.5 py-1">
            <Text className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white">
              Collection · {collection.rex_count} rex
            </Text>
          </View>
          {collection.is_saved ? (
            <View className="rounded-full bg-white/90 px-2.5 py-1">
              <Text className="text-[11px] font-semibold text-foreground">Saved</Text>
            </View>
          ) : null}
        </View>

        <View className="flex-row items-end gap-3">
          <View className="min-w-0 flex-1">
            <Text
              className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white/75"
              numberOfLines={1}
            >
              Curated by {owner}
            </Text>
            <Text className="mt-1 font-display text-2xl leading-tight text-white" numberOfLines={2}>
              {collection.display_name}
            </Text>
          </View>
          <SignedUserAvatar
            name={owner}
            avatar={collection.owner_avatar_url}
            className="h-9 w-9 border-2 border-white"
            sizePt={36}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default DiscoverCollectionCard;
