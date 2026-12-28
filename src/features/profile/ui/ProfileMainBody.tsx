import React from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import MyBusinessPage from '~/features/business-account/ui/page/MyBusinessPage';
import type { useProfileScreen } from '~/features/profile/hooks/useProfileScreen';
import ProfileBackButton from '~/features/profile/ui/ProfileBackButton';
import ProfileBodyChrome from '~/features/profile/ui/ProfileBodyChrome';
import ProfileContentSections from '~/features/profile/ui/sections/ProfileContentSections';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { FAB_SCROLL_CLEARANCE } from '~/shared/config/layout';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';

type Flow = ReturnType<typeof useProfileScreen>;

type Props = {
  flow: Flow;
  avatarRefreshKey: number;
  onBack?: () => void;
};

const ProfileMainBody = ({ flow, avatarRefreshKey, onBack }: Props) => {
  const { business } = flow;
  const pull = usePullToRefresh(flow.refresh);

  return (
    <ScrollView
      className="min-h-0 flex-1"
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="never"
      refreshControl={<RefreshControl refreshing={pull.refreshing} onRefresh={pull.onRefresh} />}
      contentContainerStyle={[
        webContainerStyle,
        { flexGrow: 0, paddingBottom: FAB_SCROLL_CLEARANCE },
      ]}
    >
      {onBack ? <ProfileBackButton onPress={onBack} className="mx-4 mt-4" /> : null}

      <ProfileBodyChrome flow={flow} avatarRefreshKey={avatarRefreshKey} />

      {business.showMyBusinessPage ? (
        <View className="px-4 pb-4">
          <MyBusinessPage />
        </View>
      ) : business.showContentTabs ? (
        <ProfileContentSections flow={flow} />
      ) : null}
    </ScrollView>
  );
};

export default ProfileMainBody;
