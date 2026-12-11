import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MapPin, Link2 } from 'lucide-react-native';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import { Theme } from '~/shared/theme/Theme';
import type { Recommendation } from '~/shared/types/recommendation';
import { CATEGORY_ICON_FALLBACK } from '~/shared/api/categories';
import { categoryDisplayLabel, placeDisplayTitle } from '~/shared/lib/recommendation';
import { singleLineEllipsisTextStyle } from '~/shared/lib/ui/styles';

function WebsiteLink({ website }: { website: RexDetailView['website'] }) {
  if (!website.href) return null;
  return (
    <Pressable
      onPress={website.open}
      accessibilityRole="link"
      accessibilityLabel={`Open ${website.text}`}
      className="flex-row items-center gap-1.5 self-start active:opacity-80"
      style={{ maxWidth: '100%' }}
    >
      <Link2 size={14} color={Theme.colors.accentForeground} />
      <Text
        className="min-w-0 flex-1 text-sm font-medium text-accent-foreground"
        numberOfLines={1}
        ellipsizeMode="tail"
        style={singleLineEllipsisTextStyle}
      >
        {website.text}
      </Text>
    </Pressable>
  );
}

type Props = {
  recommendation: Recommendation;
  detail: RexDetailView;
};

function DetailTitleBlock({ recommendation, detail }: Props) {
  return (
    <View className="gap-1.5">
      <View className="flex-row items-center gap-1.5 self-start rounded-full bg-border/40 px-2.5 py-1">
        <Text className="text-xs">{recommendation.categoryIcon ?? CATEGORY_ICON_FALLBACK}</Text>
        <Text className="text-xs font-medium capitalize text-foreground">
          {categoryDisplayLabel(recommendation.category)}
        </Text>
      </View>
      <Text className="font-display text-2xl text-foreground">
        {placeDisplayTitle(recommendation.title)}
      </Text>
      {detail.placeLocationLine ? (
        <Pressable
          onPress={detail.openMaps}
          accessibilityRole="link"
          accessibilityLabel={`Open ${detail.placeLocationLine} in Maps`}
          className="flex-row items-start gap-1.5 self-start active:opacity-80"
          style={{ maxWidth: '100%' }}
        >
          <View className="h-5 justify-center">
            <MapPin size={14} color={Theme.colors.secondaryText} />
          </View>
          <Text className="min-w-0 shrink text-sm text-muted-foreground">
            {detail.placeLocationLine}
          </Text>
        </Pressable>
      ) : null}
      <WebsiteLink website={detail.website} />
      {detail.onlineLocationText ? (
        <Text className="text-sm text-muted-foreground">{detail.onlineLocationText}</Text>
      ) : null}
    </View>
  );
}

export default DetailTitleBlock;
