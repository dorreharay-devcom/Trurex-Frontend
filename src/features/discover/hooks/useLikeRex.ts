import { useMutation, useQueryClient } from '@tanstack/react-query';
import { likeRex, unlikeRex } from '~/features/discover/api/rexLikesApi';
import { useAuth } from '~/features/auth/providers';
import { patchFeedLike } from '~/features/rex-detail/lib/patchRecommendationCaches';
import type { Recommendation } from '~/shared/types/recommendation';
import { unknownErrorMessage } from '~/shared/lib/data/guards';
import { toastError } from '~/shared/lib/appToast';
import { didAccountFrozenMutationToast } from '~/shared/lib/errors/restriction';
import { assertOnlineForMutation } from '~/shared/lib/network/assertOnline';
import { track, AnalyticsEvent } from '~/shared/lib/analytics/track';

type LikeState = { liked: boolean; likes: number };

type LikeChange = { rexId: string; next: LikeState; previous: LikeState };

function toggledLike({ liked, likes }: LikeState): LikeState {
  return liked
    ? { liked: false, likes: Math.max(0, likes - 1) }
    : { liked: true, likes: likes + 1 };
}

async function submitLikeChange({ rexId, next }: LikeChange) {
  if (next.liked) {
    await likeRex(rexId);
  } else {
    await unlikeRex(rexId);
  }
}

function toastLikeError(error: unknown) {
  if (didAccountFrozenMutationToast(error)) return;
  const detail = unknownErrorMessage(error, '').trim();
  if (detail) {
    toastError(detail);
  } else {
    toastError("Couldn't update like", 'Try again.');
  }
}

export function useLikeRex(rec: Recommendation) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: submitLikeChange,
    onMutate: ({ rexId, next }) => patchFeedLike(queryClient, rexId, next.liked, next.likes),
    onSuccess: (_data, { next }) => track(AnalyticsEvent.RexLiked, { liked: next.liked }),
    onError: (error, { rexId, previous }) => {
      patchFeedLike(queryClient, rexId, previous.liked, previous.likes);
      toastLikeError(error);
    },
  });

  const pending =
    mutation.isPending && mutation.variables.rexId === rec.id ? mutation.variables.next : null;
  const current = pending ?? { liked: rec.isLiked, likes: rec.likes };

  const toggleLike = () => {
    if (!user) {
      toastError('Sign in required', 'Please sign in to like recommendations.');
      return;
    }
    if (!assertOnlineForMutation('Likes') || pending) return;
    mutation.mutate({ rexId: rec.id, next: toggledLike(current), previous: current });
  };

  return { liked: current.liked, likes: current.likes, toggleLike };
}
