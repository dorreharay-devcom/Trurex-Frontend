import { useCallback } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  commentOnRexRequest,
  deleteRexRequestComment,
  getRexRequestComments,
} from '~/features/rex-requests/api/rexRequestsApi';
import type { RexRequestCommentRow } from '~/features/rex-requests/api/types';
import { REX_REQUEST_QUERY_KEYS } from '~/features/rex-requests/config/queryKeys';
import { requireOnlineForMutation } from '~/shared/lib/network/assertOnline';

const NO_COMMENTS: RexRequestCommentRow[] = [];

export function useRexRequestComments(requestId: string) {
  const queryClient = useQueryClient();
  const queryKey = REX_REQUEST_QUERY_KEYS.comments(requestId);

  const { data, isPending, isLoadingError, refetch } = useQuery({
    queryKey,
    queryFn: () => getRexRequestComments(requestId),
    staleTime: 0,
  });

  const { mutateAsync: postComment } = useMutation({
    mutationFn: (body: string) => commentOnRexRequest({ requestId, body }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  const { mutateAsync: removeComment } = useMutation({
    mutationFn: deleteRexRequestComment,
    onSuccess: (_data, commentId) => {
      queryClient.setQueryData<RexRequestCommentRow[]>(queryKey, (rows) =>
        rows?.filter((row) => row.comment_id !== commentId),
      );
    },
  });

  const addComment = useCallback(
    async (body: string) => {
      requireOnlineForMutation('Commenting');
      await postComment(body);
    },
    [postComment],
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      requireOnlineForMutation('Deleting');
      await removeComment(commentId);
    },
    [removeComment],
  );

  return {
    comments: data ?? NO_COMMENTS,
    loading: isPending,
    loadError: isLoadingError,
    refetch,
    addComment,
    deleteComment,
  };
}
