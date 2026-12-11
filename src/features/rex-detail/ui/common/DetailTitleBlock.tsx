import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ChevronRight, MapPin, Link2 } from 'lucide-react-native';
import type { RexDetailView } from '~/features/rex-detail/hooks/useRexDetail';
import { Theme } from '~/shared/theme/Theme';
import type { Recommendation } from '~/shared/types/recommendation';
import { placeDisplayTitle } from '~/shared/lib/recommendation';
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
  onOpenBusinessPage?: () => void;
};

function DetailTitleBlock({ recommendation, detail, onOpenBusinessPage }: Props) {
  return (
    <View className="gap-1.5">
      <View className="flex-row items-center justify-between gap-2">
        <Text className="flex-1 font-display text-2xl text-foreground">
          {placeDisplayTitle(recommendation.title)}
        </Text>
        {onOpenBusinessPage ? (
          <Pressable
            onPress={onOpenBusinessPage}
            accessibilityRole="link"
            accessibilityLabel="Open business page"
            className="shrink-0 flex-row items-center gap-1 active:opacity-80"
          >
            <Text className="text-sm text-muted-foreground">Business page</Text>
            <ChevronRight size={14} color={Theme.colors.secondaryText} />
          </Pressable>
        ) : null}
      </View>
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
