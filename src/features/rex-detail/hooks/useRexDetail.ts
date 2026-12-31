import { useCallback, useMemo } from 'react';
import { Linking } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchRexDetail } from '~/features/rex-detail/api/rexDetailApi';
import { isString, normalizeWebsiteUrl } from '~/shared/lib/data/guards';
import type { Recommendation } from '~/shared/types/recommendation';
import { buildDetailRatingsFromRexDetail } from '~/features/rex-detail/lib/detailRatings';
import {
  rexCoverRemoteHttpUrl,
  rexCoverStoragePathFromRecommendation,
  rexPhotoStoragePathsFromRecommendation,
} from '~/shared/lib/media/rexImages';
import { mapDirectionsUrl } from '~/features/map/lib/directions';
import { toastError } from '~/shared/lib/appToast';
import { usePlaceSummary } from '~/features/business/hooks/usePlaceSummary';
import { rexPlaceRef } from '~/features/business/lib/placeRef';
import { rexHeroViewerPhotos } from '~/features/rex-detail/lib/photoViewer';
import { rexMediaItems } from '~/shared/lib/media/rexMedia';
import { REX_QUERY_KEYS } from '~/shared/config/queryKeys';

function normalizeGalleryPath(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'null' || trimmed === 'undefined') return null;
  return trimmed;
}

export function useRexDetail(recommendation: Recommendation | null, visible: boolean) {
  const { data: rexDetail, isLoading: detailLoading } = useQuery({
    queryKey: REX_QUERY_KEYS.detail(recommendation?.id),
    queryFn: async ({ queryKey }) => {
      const [, id] = queryKey;
      if (!isString(id)) {
        throw new Error('Missing rex id');
      }
      return fetchRexDetail(id);
    },
    enabled: visible && isString(recommendation?.id),
    staleTime: 60_000,
    refetchOnMount: true,
  });

  const { data: placeSummary, isLoading: businessPageLoading } = usePlaceSummary(
    visible ? rexPlaceRef(recommendation?.id) : null,
  );

  const businessPage = useMemo(() => {
    if (!recommendation || !placeSummary?.is_visible_business_page) return null;
    return { rexId: recommendation.id, totalRexCount: placeSummary.total_rex_count };
  }, [recommendation, placeSummary]);

  const detailRatings = useMemo(() => {
    if (!rexDetail) return { overall: null, dimensions: [] };
    return buildDetailRatingsFromRexDetail(rexDetail);
  }, [rexDetail]);

  const galleryPaths = useMemo(() => {
    if (!recommendation) return [];
    const fromDetail =
      rexDetail?.photo_paths
        ?.map((p) => normalizeGalleryPath(String(p)))
        .filter((p): p is string => p != null) ?? [];
    if (fromDetail.length > 0 || rexDetail?.videos.length) return fromDetail;
    return rexPhotoStoragePathsFromRecommendation(recommendation);
  }, [rexDetail, recommendation]);

  const galleryItems = useMemo(
    () => rexMediaItems(galleryPaths, rexDetail?.videos ?? []),
    [galleryPaths, rexDetail?.videos],
  );

  const placeLocationLine = useMemo(() => {
    if (!recommendation) return '';
    const fromDetail = (rexDetail?.place_location ?? '').trim();
    const fromRec = (recommendation.location ?? '').trim();
    return fromDetail || fromRec;
  }, [recommendation, rexDetail?.place_location]);

  const onlineLocationText = (
    rexDetail?.location_text ??
    recommendation?.locationText ??
    ''
  ).trim();

  const websiteText = (rexDetail?.place_website_url ?? '').trim();
  const websiteHref = useMemo(() => normalizeWebsiteUrl(websiteText), [websiteText]);
  const openWebsite = useCallback(() => {
    if (!websiteHref) return;
    void Linking.openURL(websiteHref).catch(() => {
      toastError('Could not open link', 'Check the site URL and try again.');
    });
  }, [websiteHref]);

  const mapsQuery = placeLocationLine || recommendation?.title || '';
  const openMaps = useCallback(() => {
    if (!mapsQuery) return;
    void Linking.openURL(mapDirectionsUrl(mapsQuery)).catch(() => {
      toastError('Could not open maps', 'Try again.');
    });
  }, [mapsQuery]);

  const coverPath = useMemo(
    () => (recommendation ? rexCoverStoragePathFromRecommendation(recommendation) : null),
    [recommendation],
  );
  const coverHttp = useMemo(
    () => (recommendation ? rexCoverRemoteHttpUrl(recommendation) : null),
    [recommendation],
  );
  const hasCoverImage = Boolean(coverPath || coverHttp);
  const viewerPhotos = useMemo(
    () => rexHeroViewerPhotos({ galleryPaths, coverPath, coverHttp }),
    [galleryPaths, coverPath, coverHttp],
  );
  const showHeroLoading =
    Boolean(visible && recommendation) &&
    detailLoading &&
    galleryItems.length === 0 &&
    !hasCoverImage &&
    !recommendation?.placeholderColors?.length &&
    !recommendation?.categoryIcon?.trim();

  return {
    rexDetail,
    detailRatings,
    galleryItems,
    placeLocationLine,
    onlineLocationText,
    website: { text: websiteText, href: websiteHref, open: openWebsite },
    openMaps,
    coverPath,
    coverHttp,
    hasCoverImage,
    viewerPhotos,
    showHeroLoading,
    businessPage,
    businessPageLoading,
  };
}

export type RexDetailView = ReturnType<typeof useRexDetail>;
