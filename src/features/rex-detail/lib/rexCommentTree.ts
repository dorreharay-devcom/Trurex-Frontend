import type { MyProfile } from '~/features/business-account/types/myProfile';
import type { MentionRef } from '~/features/mentions/types/mention';
import type { RexComment } from '~/features/rex-detail/types/rexComment';

type OptimisticCommentInput = {
  rexId: string;
  body: string;
  parentCommentId: string | null;
  author: Pick<MyProfile, 'id' | 'displayName' | 'handle' | 'avatarUrl' | 'verified'>;
  mentions: MentionRef[];
};

export function updateCommentInTree(
  items: RexComment[],
  commentId: string,
  map: (comment: RexComment) => RexComment,
): RexComment[] {
  return items.map((comment) => {
    if (comment.id === commentId) {
      return map(comment);
    }
    if (comment.replies.length) {
      return {
        ...comment,
        replies: updateCommentInTree(comment.replies, commentId, map),
      };
    }
    return comment;
  });
}

export function withCommentLike(
  items: RexComment[],
  commentId: string,
  liked: boolean,
): RexComment[] {
  return updateCommentInTree(items, commentId, (comment) => ({
    ...comment,
    liked_by_me: liked,
    like_count: Math.max(0, (comment.like_count ?? 0) + (liked ? 1 : -1)),
  }));
}

export function removeCommentFromTree(items: RexComment[], commentId: string): RexComment[] {
  const next: RexComment[] = [];
  for (const comment of items) {
    if (comment.id === commentId) continue;
    if (!comment.replies.length) {
      next.push(comment);
      continue;
    }
    const replies = removeCommentFromTree(comment.replies, commentId);
    if (replies.length === comment.replies.length) {
      next.push(comment);
      continue;
    }
    next.push({
      ...comment,
      replies,
      reply_count: Math.max(0, replies.length),
    });
  }
  return next;
}

export function optimisticRexComment({
  rexId,
  body,
  parentCommentId,
  author,
  mentions,
}: OptimisticCommentInput): RexComment {
  const now = new Date();
  const timestamp = now.toISOString();
  return {
    id: `temp-${now.getTime()}`,
    rex_id: rexId,
    parent_comment_id: parentCommentId,
    author_id: author.id,
    body,
    created_at: timestamp,
    updated_at: timestamp,
    like_count: 0,
    liked_by_me: false,
    reply_count: 0,
    profile: {
      display_name: author.displayName,
      avatar_url: author.avatarUrl,
      username: author.handle,
      relationship_status: null,
      verified: author.verified,
    },
    replies: [],
    mentions,
  };
}

export function insertOptimisticComment(tree: RexComment[], comment: RexComment): RexComment[] {
  if (!comment.parent_comment_id) {
    return [comment, ...tree];
  }
  return tree.map((node) => {
    if (node.id === comment.parent_comment_id) {
      return {
        ...node,
        reply_count: (node.reply_count ?? 0) + 1,
        replies: [...node.replies, comment],
      };
    }
    if (node.replies.length) {
      return { ...node, replies: insertOptimisticComment(node.replies, comment) };
    }
    return node;
  });
}

export function totalRexCommentCount(items: RexComment[]): number {
  let count = 0;
  const walk = (list: RexComment[]) => {
    for (const comment of list) {
      count += 1;
      if (comment.replies.length) {
        walk(comment.replies);
      }
    }
  };
  walk(items);
  return count;
}

export function resolveTopLevelReplyParentId(
  comments: RexComment[],
  parentCommentId: string | null | undefined,
): string | null {
  if (!parentCommentId) {
    return null;
  }
  const isTopLevel = comments.some((comment) => comment.id === parentCommentId);
  if (!isTopLevel) {
    throw new Error('You can only reply to a top-level comment');
  }
  return parentCommentId;
}
