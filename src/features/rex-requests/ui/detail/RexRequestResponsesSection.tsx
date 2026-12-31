import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import type { useRexRequestResponses } from '~/features/rex-requests/hooks/detail/useRexRequestResponses';
import type { useUntagRexFromRequest } from '~/features/rex-requests/hooks/detail/useUntagRexFromRequest';
import RexRequestResponseCard from '~/features/rex-requests/ui/detail/RexRequestResponseCard';
import RexRequestResponsesSkeleton from '~/features/rex-requests/ui/detail/RexRequestResponsesSkeleton';
import { Share2, Tag } from '~/shared/ui/icons';

type ActionButtonProps = {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
};

function RequestActionButton({ icon: Icon, label, onPress }: ActionButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="flex-row items-center gap-1.5 rounded-full bg-primary px-4 py-2"
    >
      <Icon size={14} color={Theme.colors.primaryForeground} />
      <Text className="text-sm font-semibold text-primary-foreground">{label}</Text>
    </TouchableOpacity>
  );
}

type EmptyStateProps = {
  title: string;
  body?: string;
  action?: React.ReactNode;
};

function EmptyState({ title, body, action }: EmptyStateProps) {
  return (
    <View className="items-center gap-1 py-4">
      <Text className="text-center text-base font-semibold text-foreground">{title}</Text>
      {body ? <Text className="text-center text-sm text-muted-foreground">{body}</Text> : null}
      {action ? <View className="mt-3">{action}</View> : null}
    </View>
  );
}

type EmptyProps = {
  request: RexRequestRow;
  isOwner: boolean;
  onTagRex: () => void;
  onShare: () => void;
};

function ResponsesEmpty({ request, isOwner, onTagRex, onShare }: EmptyProps) {
  if (request.status !== 'open') return <EmptyState title="No Rex were recommended" />;
  if (isOwner) {
    return (
      <EmptyState
        title="No Rex yet"
        body="Share your request so friends can recommend a spot."
        action={<RequestActionButton icon={Share2} label="Share request" onPress={onShare} />}
      />
    );
  }
  const helpWhom = request.requester_display_name ? ` ${request.requester_display_name}` : '';
  return (
    <EmptyState
      title="No Rex yet"
      body={`Know a good spot? Be the first to help${helpWhom}.`}
      action={<RequestActionButton icon={Tag} label="Tag a Rex" onPress={onTagRex} />}
    />
  );
}

type Props = {
  request: RexRequestRow;
  isOwner: boolean;
  viewerId: string | undefined;
  responses: ReturnType<typeof useRexRequestResponses>;
  untag: ReturnType<typeof useUntagRexFromRequest>;
  onTagRex: () => void;
  onShare: () => void;
  onOpenRex?: (rexId: string) => void;
};

function RexRequestResponsesSection({
  request,
  isOwner,
  viewerId,
  responses,
  untag,
  onTagRex,
  onShare,
  onOpenRex,
}: Props) {
  if (responses.isLoading) return <RexRequestResponsesSkeleton />;
  if (responses.isError) {
    return <QueryErrorState title="Couldn't load Rex" onRetry={() => void responses.refetch()} />;
  }
  if (responses.responses.length === 0) {
    return (
      <ResponsesEmpty request={request} isOwner={isOwner} onTagRex={onTagRex} onShare={onShare} />
    );
  }

  const canTag = request.status === 'open' && !isOwner;
  return (
    <View className="gap-2">
      {canTag ? (
        <View className="items-end">
          <RequestActionButton icon={Tag} label="Tag a Rex" onPress={onTagRex} />
        </View>
      ) : null}
      {responses.responses.map((r) => (
        <RexRequestResponseCard
          key={r.response_id}
          response={r}
          onPress={() => onOpenRex?.(r.rex_id)}
          canUntag={viewerId === r.responder_id}
          untagging={untag.isPending(r.rex_id)}
          onUntag={() => untag.untag(r.rex_id)}
        />
      ))}
    </View>
  );
}

export default RexRequestResponsesSection;
