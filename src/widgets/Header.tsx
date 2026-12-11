import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { useCompactLayout } from '~/shared/hooks/useCompactLayout';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import type { RecommendationOpenOptions } from '~/shared/types/recommendation';
import HeaderActions from '~/widgets/header/HeaderActions';
import HeaderLogo from '~/widgets/header/HeaderLogo';

type Props = {
  onAddPress?: () => void;
  onUserPress?: (userId: string) => void;
  onRexPress?: (rexId: string, options?: RecommendationOpenOptions) => void;
  onRexRequestPress?: (requestId: string) => void;
  onReferralsPress?: () => void;
  onMyBusinessPagePress?: () => void;
  isProfileActive?: boolean;
};

const headerTopPadding = (safeTop: number) => (isWeb ? 12 : safeTop + 6);

const Header = ({
  onAddPress,
  onUserPress,
  onRexPress,
  onRexRequestPress,
  onReferralsPress,
  onMyBusinessPagePress,
  isProfileActive,
}: Props) => {
  const insets = useSafeAreaInsets();
  const { activeProfile } = useAccountMode();
  const compact = useCompactLayout();

  return (
    <View
      className="w-full border-b border-border bg-card"
      style={{ paddingTop: headerTopPadding(insets.top) }}
    >
      <View
        className={cn(
          'w-full flex-row items-center justify-between pb-2',
          compact ? 'gap-1 pl-4 pr-2' : 'px-4 sm:px-6 lg:px-8',
        )}
      >
        <HeaderLogo />

        <HeaderActions
          compact={compact}
          profileActive={isProfileActive}
          profileName={activeProfile?.displayName || 'You'}
          avatarPath={activeProfile?.avatarUrl ?? null}
          onAddPress={onAddPress}
          onUserPress={onUserPress}
          onRexPress={onRexPress}
          onRexRequestPress={onRexRequestPress}
          onReferralsPress={onReferralsPress}
          onMyBusinessPagePress={onMyBusinessPagePress}
        />
      </View>
    </View>
  );
};

export default Header;
