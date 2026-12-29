import React, { memo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Check, MapPin } from 'lucide-react-native';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { formatCompactRelativeTime } from '~/shared/lib/data/date';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { formatRequestLocation } from '~/features/rex-requests/lib/location';
import {
  RequestAskedLine,
  RequestMetaItem,
  RequestTimingAndAudience,
} from '~/features/rex-requests/ui/common/RequestMeta';

type Props = {
  request: RexRequestRow;
  onPress?: () => void;
};

function countsLabel(request: RexRequestRow): string {
  const comments = request.comment_count === 1 ? 'comment' : 'comments';
  return `${request.response_count} Rex · ${request.comment_count} ${comments}`;
}

const RESOLVED_GREEN = '#15803D';

function ResolvedStatus() {
  return (
    <View className="flex-row items-center gap-0.5">
      <Text className="text-xs text-muted-foreground">· </Text>
      <Check size={12} color={RESOLVED_GREEN} strokeWidth={2.5} />
      <Text className="text-xs font-semibold" style={{ color: RESOLVED_GREEN }}>
        Resolved
      </Text>
    </View>
  );
}

function RequesterLine({ request }: { request: RexRequestRow }) {
  if (!request.requester_display_name) {
    return (
      <Text className="text-xs text-muted-foreground" numberOfLines={1}>
        {formatCompactRelativeTime(request.created_at)}
      </Text>
    );
  }
  return (
    <>
      <SignedUserAvatar
        name={request.requester_display_name}
        avatar={request.requester_avatar_url}
        verified={request.requester_verified}
        className="h-7 w-7"
        sizePt={28}
      />
      <RequestAskedLine name={request.requester_display_name} createdAt={request.created_at} />
    </>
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
  const category = categoryLabel(request.categories);
  const location = formatRequestLocation(request.location_text);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      disabled={!onPress}
      className="rounded-xl border border-border bg-card p-4"
    >
      <View className="flex-row items-center gap-2">
        <View className="min-w-0 flex-1 flex-row items-center gap-2">
          <RequesterLine request={request} />
          {resolved ? <ResolvedStatus /> : null}
        </View>
        <Text className="shrink-0 text-xs text-muted-foreground">{countsLabel(request)}</Text>
      </View>

      <Text className="mt-2.5 font-display text-lg leading-snug text-foreground" numberOfLines={3}>
        {request.looking_for_text}
      </Text>

      <View className="mt-3 gap-1">
        {location ? <RequestMetaItem icon={MapPin} label={location} truncate /> : null}
        <View className="flex-row flex-wrap items-center gap-x-4 gap-y-1">
          {category ? (
            <Text className="text-xs font-medium text-foreground" numberOfLines={1}>
              {category}
            </Text>
          ) : null}
          <RequestTimingAndAudience request={request} showDefaults={false} />
        </View>
      </View>
    </TouchableOpacity>
  );
});

export default RexRequestCard;
