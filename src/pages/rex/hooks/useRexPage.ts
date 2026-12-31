import { useMemo } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { fetchRexDetail } from '~/features/rex-detail/api/rexDetailApi';
import { usePlaceSummary } from '~/features/business/hooks/usePlaceSummary';
import { rexPlaceRef } from '~/features/business/lib/placeRef';
import { rexDetailRowToRecommendation } from '~/features/rex-detail/lib/rexDetailToRecommendation';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';
import { firstRouteParam, parseOptionalRouteId } from '~/shared/lib/navigation/routeIds';

export function useRexPage() {
  const raw = useLocalSearchParams<{
    rexId: string | string[];
    commentId?: string | string[];
    comments?: string | string[];
  }>();
  const rexId = parseOptionalRouteId(raw.rexId) ?? '';
  const comments = firstRouteParam(raw.comments);
  const scrollToCommentId = parseOptionalRouteId(raw.commentId) ?? undefined;
  const scrollToComments = !scrollToCommentId && (comments === '1' || comments === 'true');

  const { data, isPending, isLoading, isError } = useQuery({
    queryKey: REX_QUERY_KEYS.detail(rexId),
    queryFn: () => fetchRexDetail(rexId),
    enabled: rexId.length > 0,
  });

  usePlaceSummary(rexPlaceRef(rexId));

  const recommendation = useMemo(() => (data ? rexDetailRowToRecommendation(data) : null), [data]);

  return {
    rexId,
    scrollToCommentId,
    scrollToComments,
    recommendation,
    isPending,
    isLoading,
    isError,
  };
}

export type RexPageState = ReturnType<typeof useRexPage>;
