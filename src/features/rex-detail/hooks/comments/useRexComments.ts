import { useCallback, useEffect, useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Backend } from '~/shared/api/client';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import {
  addRexComment,
  deleteRexComment,
  getRexComments,
  likeRexComment,
  unlikeRexComment,
} from '~/features/rex-detail/api/rexCommentsApi';
import { REX_COMMENTS_QUERY_KEY } from '~/features/rex-detail/config/queryKeys';
import {
  insertOptimisticComment,
  optimisticRexComment,
  removeCommentFromTree,
  totalRexCommentCount,
  withCommentLike,
} from '~/features/rex-detail/lib/rexCommentTree';
import { patchFeedCommentCount } from '~/features/rex-detail/lib/patchRecommendationCaches';
import type { MentionRef } from '~/features/mentions/types/mention';
import type { RexComment } from '~/features/rex-detail/types/rexComment';
import { assertOnlineForMutation } from '~/shared/lib/network/assertOnline';
import { subscribeRealtimeWithResume } from '~/shared/lib/realtime/subscribeWithResume';

const REALTIME_SELF_ECHO_MS = 1_500;
const NO_COMMENTS: RexComment[] = [];

type NewComment = { body: string; parentCommentId: string | null; optimistic: RexComment };

type CommentLike = { commentId: string; liked: boolean };

export function useRexComments(rexId: string) {
  const queryClient = useQueryClient();
  const { activeProfile } = useAccountMode();
  const likesInFlight = useRef(new Set<string>());
  const suppressRealtimeUntil = useRef(0);
  const queryKey = REX_COMMENTS_QUERY_KEY(rexId);

  const { data, isPending, isLoadingError, refetch } = useQuery({
    queryKey,
    queryFn: () => getRexComments(rexId),
    staleTime: 0,
  });

  useEffect(() => {
    if (data) patchFeedCommentCount(queryClient, rexId, totalRexCommentCount(data));
  }, [data, queryClient, rexId]);

  useEffect(() => {
    const topic = `rex-comments-${rexId}`;
    const refresh = () => {
      void queryClient.invalidateQueries({ queryKey: REX_COMMENTS_QUERY_KEY(rexId) });
    };
    return subscribeRealtimeWithResume({
      enabled: true,
      topic,
      createChannel: () =>
        Backend.channel(topic).on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'rex_comments',
            filter: `rex_id=eq.${rexId}`,
          },
          () => {
            if (Date.now() < suppressRealtimeUntil.current) return;
            refresh();
          },
        ),
      onSoftRefresh: refresh,
    });
  }, [queryClient, rexId]);

  const changeComments = (change: (comments: RexComment[]) => RexComment[]) => {
    queryClient.setQueryData<RexComment[]>(queryKey, (comments) => change(comments ?? NO_COMMENTS));
  };

  const holdRealtimeEcho = () => {
    suppressRealtimeUntil.current = Date.now() + REALTIME_SELF_ECHO_MS;
  };

  const refreshAfterWrite = () => {
    holdRealtimeEcho();
    return queryClient.invalidateQueries({ queryKey });
  };

  const { mutateAsync: postComment } = useMutation({
    mutationFn: ({ body, parentCommentId }: NewComment) =>
      addRexComment(
        { rexId, body, parentCommentId },
        queryClient.getQueryData<RexComment[]>(queryKey),
      ),
    onMutate: async ({ optimistic }) => {
      await queryClient.cancelQueries({ queryKey });
      changeComments((comments) => insertOptimisticComment(comments, optimistic));
      holdRealtimeEcho();
    },
    onError: (_error, { optimistic }) => {
      changeComments((comments) => removeCommentFromTree(comments, optimistic.id));
    },
    onSuccess: refreshAfterWrite,
  });

  const { mutateAsync: removeComment } = useMutation({
    mutationFn: async (commentId: string) => {
      if (!(await deleteRexComment(commentId))) {
        throw new Error('You can only delete your own comments');
      }
    },
    onMutate: async (commentId) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<RexComment[]>(queryKey);
      changeComments((comments) => removeCommentFromTree(comments, commentId));
      holdRealtimeEcho();
      return { previous };
    },
    onError: (_error, _commentId, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },
    onSuccess: refreshAfterWrite,
  });

  const { mutateAsync: setCommentLike } = useMutation({
    mutationFn: async ({ commentId, liked }: CommentLike) => {
      await (liked ? likeRexComment(commentId) : unlikeRexComment(commentId));
    },
    onMutate: ({ commentId, liked }) => {
      changeComments((comments) => withCommentLike(comments, commentId, liked));
    },
    onError: (_error, { commentId, liked }) => {
      changeComments((comments) => withCommentLike(comments, commentId, !liked));
    },
    onSettled: (_data, _error, { commentId }) => {
      likesInFlight.current.delete(commentId);
    },
  });

  const addComment = useCallback(
    async (body: string, parentCommentId: string | null = null, mentions: MentionRef[] = []) => {
      if (!activeProfile || !assertOnlineForMutation('Comments')) return;
      const optimistic = optimisticRexComment({
        rexId,
        body,
        parentCommentId,
        author: activeProfile,
        mentions,
      });
      await postComment({ body, parentCommentId, optimistic });
    },
    [activeProfile, postComment, rexId],
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      if (!assertOnlineForMutation('Comments')) return;
      await removeComment(commentId);
    },
    [removeComment],
  );

  const toggleCommentLike = useCallback(
    async (commentId: string, currentlyLiked: boolean) => {
      if (!assertOnlineForMutation('Comments') || likesInFlight.current.has(commentId)) return;
      likesInFlight.current.add(commentId);
      await setCommentLike({ commentId, liked: !currentlyLiked });
    },
    [setCommentLike],
  );

  return {
    comments: data ?? NO_COMMENTS,
    loading: isPending,
    loadError: isLoadingError,
    refetch,
    addComment,
    deleteComment,
    toggleCommentLike,
  };
}
