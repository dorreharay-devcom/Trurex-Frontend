import React from 'react';
import { View, Text } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { RexPhotoPlaceholder } from '~/shared/ui/media/RexPhotoPlaceholder';
import { RexInfoBand } from '~/shared/ui/media/RexInfoBand';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useCategoryIcon } from '~/shared/hooks/useActiveCategories';
import type {
  ConfirmAuthorPreview,
  ConfirmPreviewPlace,
} from '~/features/rex-create/lib/confirmPreview';

const TAGS_PREVIEW_MAX = 4;

function CategoryPill({ label, subcategory }: { label: string; subcategory: string | null }) {
  return (
    <View className="max-w-[45%] shrink rounded-full border border-border/80 bg-border/40 px-2.5 py-1">
      <Text className="text-xs font-medium capitalize text-foreground" numberOfLines={1}>
        {subcategory ?? label}
      </Text>
    </View>
  );
}

function PreviewHeader({
  author,
  avatarUrl,
  categoryLabel,
  subcategoryLabel,
}: {
  author: ConfirmAuthorPreview;
  avatarUrl: string | null;
  categoryLabel: string | null;
  subcategoryLabel: string | null;
}) {
  return (
    <View className="flex-row items-center gap-3 p-4 pb-2">
      <SignedUserAvatar name={author.name} avatar={avatarUrl} />
      <View className="min-w-0 flex-1">
        <Text className="text-sm font-semibold text-foreground" numberOfLines={1}>
          {author.name}
        </Text>
        <Text className="text-xs text-muted" numberOfLines={1}>
          {author.handle ? `${author.handle} · ` : ''}just now
        </Text>
      </View>
      {categoryLabel ? <CategoryPill label={categoryLabel} subcategory={subcategoryLabel} /> : null}
    </View>
  );
}

function PreviewMedia({
  coverPath,
  categoryIcon,
  place,
  rating,
}: {
  coverPath: string | null;
  categoryIcon: string;
  place: ConfirmPreviewPlace;
  rating: number | null;
}) {
  const [primaryAddressLine] = place.addressLines;
  return (
    <View
      className="relative mx-4 overflow-hidden rounded-xl bg-muted"
      style={{ aspectRatio: 4 / 3 }}
    >
      {coverPath ? (
        <SignedStorageImage
          bucket={REX_IMAGES_BUCKET}
          storagePath={coverPath}
          className="absolute inset-0"
          contentFit="cover"
          accessibilityLabel={place.title}
        />
      ) : (
        <RexPhotoPlaceholder
          categoryIcon={categoryIcon}
          className="absolute inset-0 h-full w-full"
          emojiSize={46}
          accessibilityLabel={place.title}
        />
      )}
      <RexInfoBand title={place.title} location={primaryAddressLine} rating={rating} />
    </View>
  );
}

function TipQuote({ tip }: { tip: string }) {
  if (tip.length === 0) return null;
  return (
    <View className="mx-4 mt-3 rounded-lg border-l-4 border-primary bg-accent px-3 py-2">
      <Text className="break-words text-sm italic text-foreground" numberOfLines={2}>
        &quot;{tip}&quot;
      </Text>
    </View>
  );
}

function TagChips({ labels }: { labels: string[] }) {
  if (labels.length === 0) return null;
  const shown = labels.slice(0, TAGS_PREVIEW_MAX);
  const overflow = labels.length - shown.length;
  return (
    <View className="flex-row flex-wrap gap-1.5 px-4 pt-3">
      {[...shown, ...(overflow > 0 ? [`+${overflow}`] : [])].map((label, i) => (
        <View key={`${label}-${i}`} className="rounded-full bg-border/40 px-2.5 py-0.5">
          <Text className="text-xs text-foreground">{label}</Text>
        </View>
      ))}
    </View>
  );
}

type Props = {
  author: ConfirmAuthorPreview;
  avatarUrl: string | null;
  place: ConfirmPreviewPlace;
  coverPath: string | null;
  selectedCategoryId: string | null;
  categoryDisplayName: string | null;
  subcategoryLabel: string | null;
  rating: number | null;
  tagLabels: string[];
  tip: string;
  review: string;
};

function ConfirmPreviewCard({
  author,
  avatarUrl,
  place,
  coverPath,
  selectedCategoryId,
  categoryDisplayName,
  subcategoryLabel,
  rating,
  tagLabels,
  tip,
  review,
}: Props) {
  const categoryIcon = useCategoryIcon(selectedCategoryId);

  return (
    <View className="overflow-hidden rounded-xl border border-border bg-card pb-4">
      <PreviewHeader
        author={author}
        avatarUrl={avatarUrl}
        categoryLabel={categoryDisplayName?.trim() || null}
        subcategoryLabel={subcategoryLabel}
      />
      <PreviewMedia
        coverPath={coverPath}
        categoryIcon={categoryIcon}
        place={place}
        rating={rating}
      />
      <TipQuote tip={tip} />
      {review.length > 0 ? (
        <Text
          className="break-words px-4 pt-3 text-sm text-foreground opacity-[0.85]"
          numberOfLines={2}
        >
          {review}
        </Text>
      ) : null}
      <TagChips labels={tagLabels} />
    </View>
  );
}

export default ConfirmPreviewCard;
