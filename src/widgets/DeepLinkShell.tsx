import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '~/widgets/Header';
import TabBar from '~/widgets/TabBar';
import type { Tab } from '~/shared/config/mainTabs';
import { useCompactLayout } from '~/shared/hooks/useCompactLayout';
import { useOpenMyBusinessPage } from '~/features/business-account/hooks/useOpenMyBusinessPage';
import { Routes, toUserRoute } from '~/shared/config/routes';
import type { RecommendationOpenOptions } from '~/shared/types/recommendation';

type Props = {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
  onRexPress: (rexId: string, options?: RecommendationOpenOptions) => void;
  children: React.ReactNode;
};

const DeepLinkShell = ({ currentTab, onTabChange, onRexPress, children }: Props) => {
  const router = useRouter();
  const openMyBusinessPage = useOpenMyBusinessPage();
  const compact = useCompactLayout();
  const tabBar = <TabBar currentTab={currentTab} onTabChange={onTabChange} />;

  return (
    <View className="flex-1 bg-background">
      <Header
        onUserPress={(userId) => router.replace(toUserRoute(userId))}
        onRexPress={onRexPress}
        onReferralsPress={() => router.push(Routes.Referrals)}
        onMyBusinessPagePress={() => void openMyBusinessPage()}
      />
      {compact ? null : tabBar}
      <View className="min-h-0 flex-1">{children}</View>
      {compact ? tabBar : null}
    </View>
  );
};

export default DeepLinkShell;
