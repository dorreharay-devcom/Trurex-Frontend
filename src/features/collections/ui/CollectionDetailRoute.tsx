import React, { useCallback } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import CollectionDetailScreen from '~/features/gems/ui/CollectionDetailScreen';
import { COLLECTIONS_QUERY_KEYS } from '~/features/collections/config/queryKeys';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { MAIN_TAB_HREF, TAB } from '~/shared/config/mainTabs';
import { useOriginTab } from '~/shared/hooks/useOriginTab';
import { openRecommendation } from '~/shared/lib/navigation/createRex';
import { parseOptionalRouteId } from '~/shared/lib/navigation/routeIds';

const QUERIES_TO_REFRESH_ON_CLOSE = [
  COLLECTIONS_QUERY_KEYS.myCollections,
  COLLECTIONS_QUERY_KEYS.mySavedCollections,
  COLLECTIONS_QUERY_KEYS.mySavedRexes,
] as const;

function CollectionLinkInvalid({ onBack }: { onBack: () => void }) {
  return (
    <View className="flex-1">
      <DetailTopBar onBack={onBack} />
      <View className="flex-1 items-center justify-center gap-2 px-8">
        <Text className="text-lg font-semibold text-foreground">Collection not found</Text>
        <Text className="text-center text-sm text-muted-foreground">
          This link is invalid or the collection may have been removed.
        </Text>
      </View>
    </View>
  );
}

export default function CollectionDetailRoute() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { height: windowHeight } = useWindowDimensions();
  const raw = useLocalSearchParams<{ id?: string | string[] }>();
  const collectionId = parseOptionalRouteId(raw.id);
  const originTab = useOriginTab(TAB.faves);

  const close = useCallback(() => {
    QUERIES_TO_REFRESH_ON_CLOSE.forEach((key) => {
      void queryClient.invalidateQueries({ queryKey: [...key] });
    });
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(MAIN_TAB_HREF[originTab]);
  }, [queryClient, router, originTab]);

  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: true,
    windowHeight,
    onClose: close,
  });

  return (
    <OverlayModal embedded onRequestClose={handleClose} contentTranslateY={sheetTranslateY}>
      {collectionId ? (
        <CollectionDetailScreen
          collectionId={collectionId}
          onBack={handleClose}
          onRecommendationPress={(rec, options) =>
            openRecommendation(router, rec, originTab, options)
          }
        />
      ) : (
        <CollectionLinkInvalid onBack={handleClose} />
      )}
    </OverlayModal>
  );
}
