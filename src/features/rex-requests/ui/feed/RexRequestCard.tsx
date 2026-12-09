import React, { memo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Clock, MapPin, MessageCircle, Tag, type LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { cn } from '~/shared/lib/ui/styles';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import {
  RequestAskedLine,
  RequestMetaItem,
  RequestTimingAndAudience,
} from '~/features/rex-requests/ui/common/RequestMeta';

type Props = {
  request: RexRequestRow;
  onPress?: () => void;
};

function Count({ icon: Icon, value }: { icon: LucideIcon; value: number }) {
  return (
    <View className="flex-row items-center gap-1">
      <Icon size={13} color={Theme.colors.secondaryText} />
      <Text className="text-xs text-muted-foreground">{value}</Text>
    </View>
  );
}

function RequesterAvatar({ request }: { request: RexRequestRow }) {
  if (!request.requester_display_name) {
    return (
      <View
        className="h-7 w-7 items-center justify-center rounded-full"
        style={{ backgroundColor: `${Theme.colors.primary}26` }}
      >
        <Clock size={14} color={Theme.colors.primary} />
      </View>
    );
  }
  return (
    <SignedUserAvatar
      name={request.requester_display_name}
      avatar={request.requester_avatar_url}
      verified={request.requester_verified}
      className="h-7 w-7"
      sizePt={28}
    />
  );
}

function categoryLabel(categories: RexRequestRow['categories']) {
  const [first, ...rest] = categories;
  if (!first) return null;
  const label = `${first.icon} ${first.name}`;
  return rest.length > 0 ? `${label} +${rest.length}` : label;
}

const RexRequestCard = memo(function RexRequestCard({ request, onPress }: Props) {
  const resolved = request.status === 'resolved';
  const asker = request.requester_display_name ?? 'You';
  const category = categoryLabel(request.categories);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      disabled={!onPress}
      className={cn('rounded-xl border border-border bg-card p-4', resolved && 'opacity-60')}
    >
      <View className="flex-row items-center gap-2">
        <RequesterAvatar request={request} />
        <RequestAskedLine name={asker} createdAt={request.created_at} resolved={resolved} />
        <View className="flex-row items-center gap-3">
          <Count icon={Tag} value={request.response_count} />
          <Count icon={MessageCircle} value={request.comment_count} />
        </View>
      </View>

      <Text className="mt-2.5 font-display text-lg leading-snug text-foreground" numberOfLines={3}>
        {request.looking_for_text}
      </Text>

      <View className="mt-3 gap-1">
        {request.location_text ? (
          <RequestMetaItem icon={MapPin} label={request.location_text} truncate />
        ) : null}
        <View className="flex-row flex-wrap items-center gap-x-4 gap-y-1">
          {category ? (
            <Text className="text-xs font-medium text-foreground" numberOfLines={1}>
              {category}
            </Text>
          ) : null}
          <RequestTimingAndAudience request={request} />
        </View>
      </View>
    </TouchableOpacity>
  );
});

export default RexRequestCard;
