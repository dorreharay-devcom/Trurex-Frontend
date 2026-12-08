import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import { Flag, MoreHorizontal, Trash2 } from 'lucide-react-native';
import { SignedUserAvatar } from '~/shared/ui/media/SignedUserAvatar';
import CollapsibleMentionText from '~/features/mentions/ui/CollapsibleMentionText';
import { canDeleteRexComment } from '~/features/rex-detail/api/rexCommentsApi';
import type { RexComment } from '~/features/rex-detail/types/rexComment';
import { formatCompactRelativeTime } from '~/shared/lib/data/date';
import { Theme } from '~/shared/theme/Theme';
import ActionMenu, { type ActionMenuItem } from '~/features/rex-detail/ui/common/ActionMenu';
import { LikeAction, ReplyAction } from './CommentActions';

export type CommentRowProps = {
  comment: RexComment;
  currentUserId?: string;
  isReply?: boolean;
  onReply: (id: string) => void;
  onDelete: (id: string) => void;
  onUserPress?: (userId: string) => void;
  onToggleLike: (commentId: string, currentlyLiked: boolean) => void;
  onReport?: (commentId: string) => void;
  highlight?: boolean;
  onRowRef?: (commentId: string, ref: View | null) => void;
};

const CommentRow: React.FC<CommentRowProps> = ({
  comment,
  currentUserId,
  isReply,
  onReply,
  onDelete,
  onUserPress,
  onToggleLike,
  onReport,
  highlight,
  onRowRef,
}) => {
  const canDelete = canDeleteRexComment(comment, currentUserId);
  const name = comment.profile?.display_name?.trim() || 'Member';
  const canReport = Boolean(
    onReport && currentUserId && comment.author_id && currentUserId !== comment.author_id,
  );

  const goToProfile = () => comment.author_id && onUserPress?.(comment.author_id);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuItems: ActionMenuItem[] = [
    ...(canDelete
      ? [
          {
            key: 'delete',
            icon: Trash2,
            label: 'Delete comment',
            destructive: true,
            onPress: () => onDelete(comment.id),
          },
        ]
      : []),
    ...(canReport
      ? [
          {
            key: 'report',
            icon: Flag,
            label: 'Report comment',
            destructive: true,
            onPress: () => onReport?.(comment.id),
          },
        ]
      : []),
  ];
  const hasMenu = menuItems.length > 0;

  return (
    <Pressable
      ref={(node) => onRowRef?.(comment.id, node)}
      collapsable={false}
      accessible={false}
      onLongPress={hasMenu ? () => setMenuOpen(true) : undefined}
      className={`flex-row gap-2.5 rounded-lg ${isReply ? 'ml-10' : ''} ${highlight ? 'bg-primary/10' : ''}`}
      style={
        highlight ? { paddingHorizontal: 6, paddingVertical: 4, marginHorizontal: -6 } : undefined
      }
    >
      <TouchableOpacity onPress={goToProfile} activeOpacity={0.7}>
        <SignedUserAvatar
          name={name}
          avatar={comment.profile?.avatar_url ?? undefined}
          verified={comment.profile?.verified}
          className="mt-0.5 h-7 w-7"
          sizePt={28}
        />
      </TouchableOpacity>
      <View className="min-w-0 flex-1">
        <View className="flex-row items-start gap-2">
          <View className="min-w-0 flex-1 flex-row flex-wrap items-baseline gap-2">
            <View className="min-w-0 flex-row items-center gap-1">
              <TouchableOpacity onPress={goToProfile} activeOpacity={0.7} className="shrink">
                <Text className="text-sm font-semibold text-foreground">{name}</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-[10px] text-muted-foreground">
              {formatCompactRelativeTime(comment.created_at)}
            </Text>
          </View>
          {hasMenu ? (
            <ActionMenu
              title="Comment"
              items={menuItems}
              open={menuOpen}
              onOpenChange={setMenuOpen}
              trigger={
                <Pressable
                  onPress={() => setMenuOpen((v) => !v)}
                  hitSlop={12}
                  accessibilityRole="button"
                  accessibilityLabel="Comment options"
                  className="h-6 w-6 items-center justify-center rounded-full active:opacity-70"
                >
                  <MoreHorizontal size={16} color={Theme.colors.secondaryText} />
                </Pressable>
              }
            />
          ) : null}
        </View>
        <CollapsibleMentionText
          body={comment.body}
          mentions={comment.mentions}
          onUserPress={onUserPress}
          className="mt-0.5 text-sm leading-relaxed text-foreground/90"
        />
        <View className="mt-1.5 flex-row flex-wrap items-center gap-2">
          <LikeAction
            count={comment.like_count ?? 0}
            liked={comment.liked_by_me ?? false}
            disabled={!currentUserId}
            onPress={() => onToggleLike(comment.id, comment.liked_by_me ?? false)}
          />
          {!isReply ? <ReplyAction onPress={() => onReply(comment.id)} /> : null}
        </View>
      </View>
    </Pressable>
  );
};

export default CommentRow;
