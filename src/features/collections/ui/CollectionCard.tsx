import React from 'react';
import { View, Text, TouchableOpacity, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import type { UserCollection } from '~/features/collections/types/collection';
import type { FallbackGradient } from '~/features/collections/lib/fallbackGradient';

const CARD_WIDTH = 176;
const CARD_HEIGHT = 224;
const COLLECTION_ASPECT = CARD_WIDTH / CARD_HEIGHT;
const COLLECTION_FALLBACK_GRADIENT_COLORS: FallbackGradient = ['#F59B0A', '#B7C7CF'];

type CollectionBadge = 'mine' | 'saved';

const BADGE_LABEL: Record<CollectionBadge, string> = { mine: 'Mine', saved: 'Saved' };

type CollectionOwner = {
  name: string;
  avatar: string | null;
};

type CollectionCardProps = {
  collection: UserCollection;
  width?: number;
  fill?: boolean;
  badge?: CollectionBadge | null;
  owner?: CollectionOwner;
  fallbackColors?: FallbackGradient;
  onPress?: () => void;
};

const defaultBadge = (collection: UserCollection): CollectionBadge =>
  collection.is_my_collection ? 'mine' : 'saved';

const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  width = CARD_WIDTH,
  fill = false,
  badge,
  owner,
  fallbackColors = COLLECTION_FALLBACK_GRADIENT_COLORS,
  onPress,
}) => {
  const backgroundImagePath =
    collection.cover_image_path ?? collection.first_rex_photo_path ?? null;
  const resolvedBadge = badge === undefined ? defaultBadge(collection) : badge;
  const rexCountLabel = collection.rex_count != null ? `${collection.rex_count} rex` : null;

  const sizeStyle: StyleProp<ViewStyle> = fill
    ? { width: '100%', aspectRatio: COLLECTION_ASPECT }
    : { width, height: Math.round(width * (CARD_HEIGHT / CARD_WIDTH)), flexShrink: 0 };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      className="relative overflow-hidden rounded-xl bg-muted"
      style={sizeStyle}
    >
      <LinearGradient
        colors={fallbackColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
      />

      {backgroundImagePath ? (
        <SignedStorageImage
          bucket={REX_IMAGES_BUCKET}
          storagePath={backgroundImagePath}
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
          contentFit="cover"
          skeletonUntilLoaded
        />
      ) : null}

      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.25)', 'rgba(0,0,0,0.78)']}
        locations={[0, 0.45, 1]}
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
      />

      {resolvedBadge ? (
        <View className="absolute left-2 top-2">
          <View
            className={`rounded-full px-2 py-0.5 ${resolvedBadge === 'mine' ? 'bg-primary' : 'bg-black/50'}`}
          >
            <Text className="text-[10px] font-semibold text-white">
              {BADGE_LABEL[resolvedBadge]}
            </Text>
          </View>
        </View>
      ) : null}

      <View className="absolute bottom-0 left-0 right-0 p-3">
        <Text className="text-sm font-bold leading-tight text-white" numberOfLines={2}>
          {collection.display_name}
        </Text>
        {owner ? (
          <View className="mt-1.5 flex-row items-center gap-1.5">
            <SignedUserAvatar
              name={owner.name}
              avatar={owner.avatar}
              className="h-5 w-5 border border-white/60"
              sizePt={20}
            />
            <Text className="min-w-0 flex-1 text-[11px] text-white/80" numberOfLines={1}>
              {[owner.name, rexCountLabel].filter(Boolean).join(' · ')}
            </Text>
          </View>
        ) : rexCountLabel ? (
          <Text className="mt-0.5 text-[11px] text-white/70">{rexCountLabel}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default CollectionCard;
