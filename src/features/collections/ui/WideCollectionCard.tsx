import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { COLLECTION_FALLBACK_GRADIENT_COLORS } from '~/features/collections/ui/CollectionCard';

const CARD_ASPECT = 16 / 9;
const SCRIM_COLORS = ['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)'] as const;
const SCRIM_LOCATIONS = [0, 0.45, 1] as const;
const COUNT_PILL_STYLE = { backgroundColor: 'rgba(0,0,0,0.4)' };
const OWNER_TEXT_STYLE = { color: 'rgba(255,255,255,0.85)' };

type Owner = {
  name: string;
  avatarUrl: string | null;
};

type Props = {
  title: string;
  rexCount: number;
  imagePath: string | null;
  saved: boolean;
  owner?: Owner;
  onPress?: () => void;
};

function WideCollectionCard({ title, rexCount, imagePath, saved, owner, onPress }: Props) {
  const ownerLabel = owner ? `, curated by ${owner.name}` : '';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${rexCount} rex${ownerLabel}`}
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
          <View className="rounded-full px-2.5 py-1" style={COUNT_PILL_STYLE}>
            <Text className="text-[11px] font-semibold text-white">{rexCount} rex</Text>
          </View>
          {saved ? (
            <View className="rounded-full bg-white/90 px-2.5 py-1">
              <Text className="text-[11px] font-semibold text-foreground">Saved</Text>
            </View>
          ) : null}
        </View>

        <View>
          <Text className="text-lg font-bold leading-tight text-white" numberOfLines={2}>
            {title}
          </Text>
          {owner ? (
            <View className="mt-1.5 flex-row items-center gap-1.5">
              <SignedUserAvatar
                name={owner.name}
                avatar={owner.avatarUrl}
                className="h-5 w-5"
                sizePt={20}
              />
              <Text className="min-w-0 flex-1 text-xs" style={OWNER_TEXT_STYLE} numberOfLines={1}>
                {owner.name}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default WideCollectionCard;
