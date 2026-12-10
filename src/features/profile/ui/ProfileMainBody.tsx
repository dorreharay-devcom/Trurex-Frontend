import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  LayoutChangeEvent,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import MyBusinessPage from '~/features/business-account/ui/page/MyBusinessPage';
import CollectionCard from '~/features/collections/ui/CollectionCard';
import { PROFILE_TAB, type ProfileTab } from '~/features/profile/config/tabs';
import { profileGridLayout } from '~/features/profile/ui/ProfileGridCell';
import type { useProfileScreen } from '~/features/profile/hooks/useProfileScreen';
import ProfileBackButton from '~/features/profile/ui/ProfileBackButton';
import ProfileBodyChrome from '~/features/profile/ui/ProfileBodyChrome';
import ProfileGridCell from '~/features/profile/ui/ProfileGridCell';
import ProfileRexCard from '~/features/profile/ui/ProfileRexCard';
import ProfileShowMoreButton from '~/features/profile/ui/ProfileShowMoreButton';
import { useProfileTabReveal } from '~/features/profile/hooks/useProfileTabReveal';
import { ProfileCollectionsSkeleton, ProfileRexGridSkeleton } from '~/features/profile/ui/skeleton';
import RexRequestCard from '~/features/rex-requests/ui/feed/RexRequestCard';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import QueryListFooter from '~/shared/ui/query/QueryListFooter';
import { Theme } from '~/shared/theme/Theme';
import { webContainerStyle } from '~/shared/lib/ui/styles';

type Flow = ReturnType<typeof useProfileScreen>;

type Props = {
  flow: Flow;
  avatarRefreshKey: number;
  onBack?: () => void;
};

const GRID_PAD = 16;

function emptyLabel(activeTab: ProfileTab): string {
  if (activeTab === PROFILE_TAB.recs) return 'No rex yet';
  if (activeTab === PROFILE_TAB.collections) return 'No collections yet';
  return 'No rex requests yet';
}

function errorTitle(activeTab: ProfileTab): string {
  if (activeTab === PROFILE_TAB.recs) return "Couldn't load rex";
  if (activeTab === PROFILE_TAB.collections) return "Couldn't load collections";
  return "Couldn't load requests";
}

function EmptyBlock({
  loading,
  isError,
  activeTab,
  contentWidth,
  onRetry,
}: {
  loading: boolean;
  isError: boolean;
  activeTab: ProfileTab;
  contentWidth: number;
  onRetry: () => void;
}) {
  if (loading) {
    if (activeTab === PROFILE_TAB.recs)
      return <ProfileRexGridSkeleton windowWidth={contentWidth} />;
    if (activeTab === PROFILE_TAB.collections) {
      return <ProfileCollectionsSkeleton windowWidth={contentWidth} />;
    }
    return (
      <View className="items-center py-8">
        <ActivityIndicator color={Theme.colors.muted} />
      </View>
    );
  }
  if (isError) {
    return <QueryErrorState title={errorTitle(activeTab)} onRetry={onRetry} />;
  }
  return (
    <Text className="py-8 text-center text-sm text-muted-foreground">{emptyLabel(activeTab)}</Text>
  );
}

const ProfileMainBody = ({ flow, avatarRefreshKey, onBack }: Props) => {
  const { width: windowWidth } = useWindowDimensions();
  const [gridContentWidth, setGridContentWidth] = useState(() =>
    Math.max(windowWidth - GRID_PAD * 2, 1),
  );
  const { numColumns, cellWidth, gap } = profileGridLayout(gridContentWidth);
  const { content, business } = flow;
  const isRecs = content.activeTab === PROFILE_TAB.recs;
  const isCollections = content.activeTab === PROFILE_TAB.collections;
  const isRexRequests = content.activeTab === PROFILE_TAB.rexRequests;

  const items = isRecs
    ? content.myRexes
    : isCollections
      ? content.myCollections
      : content.myRexRequests;
  const loading = isRecs
    ? content.rexesLoading
    : isCollections
      ? content.collectionsLoading
      : content.rexRequestsLoading;
  const isError = isRecs
    ? content.rexesError
    : isCollections
      ? content.collectionsError
      : content.rexRequestsError;
  const hasItems = business.showContentTabs && items.length > 0;

  const loadMore = isRecs
    ? content.loadMoreRexes
    : isCollections
      ? content.loadMoreCollections
      : content.loadMoreRexRequests;

  const onGridLayout = useCallback((event: LayoutChangeEvent) => {
    const next = Math.floor(event.nativeEvent.layout.width);
    if (next <= 0) return;
    setGridContentWidth((prev) => (prev === next ? prev : next));
  }, []);

  const reveal = useProfileTabReveal({
    activeTab: content.activeTab,
    loadedCount: items.length,
    hasNextPage: isRecs
      ? content.hasNextRexesPage
      : isCollections
        ? content.hasNextCollectionsPage
        : content.hasNextRexRequestsPage,
    loadMore,
  });
  const fetchingNext = isRecs
    ? content.isFetchingNextRexesPage
    : isCollections
      ? content.isFetchingNextCollectionsPage
      : content.isFetchingNextRexRequestsPage;

  const halfGap = gap / 2;

  return (
    <ScrollView
      className="min-h-0 flex-1"
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={[
        webContainerStyle,
        {
          flexGrow: 0,
          paddingBottom: 96,
        },
      ]}
    >
      {onBack ? <ProfileBackButton onPress={onBack} className="mx-4 mt-4" /> : null}

      <View>
        <ProfileBodyChrome flow={flow} avatarRefreshKey={avatarRefreshKey} />

        {business.showMyBusinessPage ? (
          <View className="px-4 pb-4">
            <MyBusinessPage />
          </View>
        ) : hasItems ? (
          <>
            <View className="px-4 pb-4">
              {isRexRequests ? (
                <View className="w-full gap-3" onLayout={onGridLayout}>
                  {content.myRexRequests.slice(0, reveal.limit).map((item) => (
                    <RexRequestCard
                      key={item.id}
                      request={item}
                      onPress={() => flow.openRexRequest(item.id)}
                    />
                  ))}
                </View>
              ) : (
                <View className="w-full" onLayout={onGridLayout}>
                  <View className="flex-row flex-wrap" style={{ marginHorizontal: -halfGap }}>
                    {isRecs
                      ? content.myRexes.slice(0, reveal.limit).map((item) => (
                          <ProfileGridCell key={item.id} numColumns={numColumns} gap={gap}>
                            <ProfileRexCard
                              rec={item}
                              width={cellWidth}
                              onPress={() => flow.onRexPress?.(item)}
                            />
                          </ProfileGridCell>
                        ))
                      : content.myCollections.slice(0, reveal.limit).map((item) => (
                          <ProfileGridCell key={item.id} numColumns={numColumns} gap={gap}>
                            <CollectionCard
                              collection={item}
                              fill
                              onPress={() => flow.openCollection(item.id)}
                            />
                          </ProfileGridCell>
                        ))}
                  </View>
                </View>
              )}
            </View>
            {reveal.canShowMore ? (
              <ProfileShowMoreButton loading={fetchingNext} onPress={reveal.showMore} />
            ) : null}
            <QueryListFooter
              loading={false}
              isError={
                isRecs
                  ? content.isFetchNextRexesError
                  : isCollections
                    ? content.isFetchNextCollectionsError
                    : content.isFetchNextRexRequestsError
              }
              onRetry={loadMore}
            />
          </>
        ) : (
          <View className="px-4 pb-2">
            <View className="w-full" onLayout={onGridLayout}>
              <EmptyBlock
                loading={loading}
                isError={isError}
                activeTab={content.activeTab}
                contentWidth={gridContentWidth}
                onRetry={
                  isRecs
                    ? content.retryRexes
                    : isCollections
                      ? content.retryCollections
                      : content.retryRexRequests
                }
              />
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ProfileMainBody;
