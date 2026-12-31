import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { Check, MapPin } from 'lucide-react-native';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import { Theme } from '~/shared/theme/Theme';
import DetailQuote from '~/features/rex-detail/ui/common/DetailQuote';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { formatRequestLocation } from '~/features/rex-requests/lib/location';
import {
  RequestAskedLine,
  RequestMetaItem,
  RequestTimingAndAudience,
} from '~/features/rex-requests/ui/common/RequestMeta';

type Props = {
  request: RexRequestRow;
  onRequesterPress?: () => void;
  showResolve?: boolean;
  resolving?: boolean;
  onResolvePress?: () => void;
};

function StatusAction({
  request,
  showResolve,
  resolving,
  onResolvePress,
}: Pick<Props, 'request' | 'showResolve' | 'resolving' | 'onResolvePress'>) {
  if (showResolve) {
    return (
      <TouchableOpacity
        onPress={onResolvePress}
        disabled={resolving}
        accessibilityRole="button"
        accessibilityLabel="Mark as resolved"
        className="flex-row items-center gap-1.5 rounded-full bg-primary px-3 py-1.5"
      >
        {resolving ? (
          <ActivityIndicator size="small" color={Theme.colors.primaryForeground} />
        ) : (
          <Check size={14} color={Theme.colors.primaryForeground} />
        )}
        <Text className="text-xs font-semibold text-primary-foreground">Mark resolved</Text>
      </TouchableOpacity>
    );
  }
  if (request.status === 'resolved') {
    return (
      <View className="flex-row items-center gap-1.5 rounded-full bg-primary/25 px-3 py-1.5">
        <Check size={14} color={Theme.colors.foreground} />
        <Text className="text-xs font-semibold text-foreground">Resolved</Text>
      </View>
    );
  }
  return null;
}

function RexRequestSummaryCard({
  request,
  onRequesterPress,
  showResolve = false,
  resolving = false,
  onResolvePress,
}: Props) {
  const name = request.requester_display_name ?? 'Member';
  const location = formatRequestLocation(request.location_text);

  return (
    <View className="gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
      <View className="flex-row items-center gap-2">
        <TouchableOpacity
          onPress={onRequesterPress}
          activeOpacity={0.7}
          disabled={!onRequesterPress}
          accessibilityRole="button"
          accessibilityLabel={`View ${name}'s profile`}
          className="min-w-0 flex-1 flex-row items-center gap-2"
        >
          <SignedUserAvatar
            name={name}
            avatar={request.requester_avatar_url}
            verified={request.requester_verified}
            className="h-7 w-7"
            sizePt={28}
          />
          <RequestAskedLine name={name} createdAt={request.created_at} />
        </TouchableOpacity>
        <StatusAction
          request={request}
          showResolve={showResolve}
          resolving={resolving}
          onResolvePress={onResolvePress}
        />
      </View>

      <Text
        accessibilityRole="header"
        className="font-display text-xl leading-snug text-foreground"
      >
        {request.looking_for_text}
      </Text>

      {request.categories.length > 0 ? (
        <View className="flex-row flex-wrap gap-1.5">
          {request.categories.map((category) => (
            <View key={category.id} className="rounded-full bg-accent px-2.5 py-1">
              <Text className="text-xs font-medium text-foreground">
                {category.icon} {category.name}
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <View className="gap-1.5">
        {location ? <RequestMetaItem icon={MapPin} label={location} truncate /> : null}
        <View className="flex-row flex-wrap items-center gap-x-4 gap-y-1">
          <RequestTimingAndAudience request={request} />
        </View>
      </View>

      <DetailQuote text={request.note} />
    </View>
  );
}

export default RexRequestSummaryCard;
