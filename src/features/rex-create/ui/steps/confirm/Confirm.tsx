import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { useQuery } from '@tanstack/react-query';
import { ProfileApi } from '~/features/profile/api/profileApi';
import { CREATE_REC_STEP_INNER } from '~/features/rex-create/config/layout';
import CreateStepTitle from '../../CreateStepTitle';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import {
  authorForConfirmPreview,
  averageCategoryRatings,
  getConfirmPreviewPlace,
  getConfirmSharingLabel,
  getConfirmTagLabels,
} from '~/features/rex-create/lib/confirmPreview';
import type { CreateRecSearchPlace, SearchEntryMode } from '~/features/rex-create/types/create';
import type { CategoryTagOption } from '~/features/rex-create/types/categoryCreateConfig';
import { ConfirmPreviewCard, ConfirmSharingLine } from './common';
import { PROFILE_QUERY_KEYS } from '~/features/profile/config/queryKeys';

const DYNO_IMAGE_SOURCE = require('@assets/dyno.svg');

type Props = {
  searchMode: SearchEntryMode;
  selectedSearchPlace: CreateRecSearchPlace | null;
  manualName: string;
  manualAddress: string;
  manualGeotag: { lat: number; lng: number } | null;
  onlineName: string;
  onlineWebsiteUrl: string;
  selectedCategoryId: string | null;
  categoryDisplayName: string | null;
  categoryRatings: Record<string, number | null>;
  scoreValueForMoney: number | null;
  scoreQuickTip: string;
  scoreReview: string;
  selectedCircleIds: Set<string>;
  privateRex: boolean;
  circleTitleLookup: readonly { id: string; title: string }[];
  subcategoryLabel: string | null;
  coverPath: string | null;
  selectedTagSlugs: string[];
  tagOptions: CategoryTagOption[];
};

const Confirm: React.FC<Props> = ({
  searchMode,
  selectedSearchPlace,
  manualName,
  manualAddress,
  manualGeotag,
  onlineName,
  onlineWebsiteUrl,
  selectedCategoryId,
  categoryDisplayName,
  categoryRatings,
  scoreValueForMoney,
  scoreQuickTip,
  scoreReview,
  selectedCircleIds,
  privateRex,
  circleTitleLookup,
  subcategoryLabel,
  coverPath,
  selectedTagSlugs,
  tagOptions,
}) => {
  const { user } = useAuth();
  const { activeProfileId } = useAccountMode();
  const { data: meProfile } = useQuery({
    queryKey: PROFILE_QUERY_KEYS.byUserId(activeProfileId),
    queryFn: () => ProfileApi.getProfile({ userId: activeProfileId! }),
    enabled: !!activeProfileId,
  });
  const author = useMemo(
    () => authorForConfirmPreview(user, meProfile ?? undefined),
    [user, meProfile],
  );

  const place = useMemo(
    () =>
      getConfirmPreviewPlace(
        searchMode,
        selectedSearchPlace,
        manualName,
        manualAddress,
        manualGeotag,
        onlineName,
        onlineWebsiteUrl,
      ),
    [
      searchMode,
      selectedSearchPlace,
      manualName,
      manualAddress,
      manualGeotag,
      onlineName,
      onlineWebsiteUrl,
    ],
  );

  const rating = useMemo(() => {
    const average = averageCategoryRatings(categoryRatings, scoreValueForMoney);
    return average == null ? null : Number(average);
  }, [categoryRatings, scoreValueForMoney]);
  const tagLabels = useMemo(
    () => getConfirmTagLabels(selectedTagSlugs, tagOptions),
    [selectedTagSlugs, tagOptions],
  );
  const sharingLabel = useMemo(
    () => getConfirmSharingLabel(privateRex, selectedCircleIds, circleTitleLookup),
    [privateRex, selectedCircleIds, circleTitleLookup],
  );

  const tip = scoreQuickTip.trim();
  const review = scoreReview.trim();

  return (
    <ScrollView
      className="flex-1"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center pb-36"
    >
      <View className={`${CREATE_REC_STEP_INNER} gap-4`}>
        <View className="mb-2 items-center gap-2">
          <View className="flex-row items-center justify-center gap-2">
            <CreateStepTitle>Looking good!</CreateStepTitle>
            <Image
              source={DYNO_IMAGE_SOURCE}
              style={{ width: 26, height: 26 }}
              contentFit="contain"
              accessibilityLabel="TruRex dinosaur"
            />
          </View>
          <Text className="text-center text-sm text-muted-foreground">
            Here&apos;s how your Rex will look in the feed
          </Text>
        </View>

        <ConfirmPreviewCard
          author={author}
          avatarUrl={meProfile?.avatarUrl ?? null}
          place={place}
          coverPath={coverPath}
          selectedCategoryId={selectedCategoryId}
          categoryDisplayName={categoryDisplayName}
          subcategoryLabel={subcategoryLabel}
          rating={rating}
          tagLabels={tagLabels}
          tip={tip}
          review={review}
        />

        <ConfirmSharingLine
          privateRex={privateRex}
          hasCircles={selectedCircleIds.size > 0}
          sharingLabel={sharingLabel}
        />
      </View>
    </ScrollView>
  );
};

export default Confirm;
