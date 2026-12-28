import React from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import CircleAssignmentSheet from '~/features/circles/ui/assignment/CircleAssignmentSheet';
import ShareProfileCard from '~/features/circles/ui/ShareProfileCard';
import { useCirclesPageState } from '~/features/circles/hooks/useCirclesPageState';
import ConnectionsSection from '~/features/circles/ui/ConnectionsSection';
import MyCirclesSection from '~/features/circles/ui/MyCirclesSection';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { FAB_SCROLL_CLEARANCE } from '~/shared/config/layout';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';

const SHOW_SHARE_PROFILE_CARD = false;

type Props = {
  isActive: boolean;
  onUserPress?: (userId: string) => void;
  onOpenCircle?: (circleId: string) => void;
};

const CirclesPage = ({ isActive, onUserPress, onOpenCircle }: Props) => {
  const { user } = useAuth();
  const { activeProfileId } = useAccountMode();
  const page = useCirclesPageState();
  const pull = usePullToRefresh(page.refresh);

  return (
    <>
      <ScrollView
        className="flex-1 w-full"
        contentContainerStyle={[webContainerStyle, { paddingBottom: FAB_SCROLL_CLEARANCE }]}
        contentContainerClassName="w-full p-4"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={pull.refreshing} onRefresh={pull.onRefresh} />}
      >
        {SHOW_SHARE_PROFILE_CARD && <ShareProfileCard isActive={isActive} />}

        <MyCirclesSection
          enabled={Boolean(user) && isActive}
          onOpenCircle={(circleId) => onOpenCircle?.(circleId)}
        />

        {activeProfileId && isActive && (
          <ConnectionsSection
            userId={activeProfileId}
            onUserPress={onUserPress}
            onAddToCircle={page.openAssign}
          />
        )}
      </ScrollView>

      <CircleAssignmentSheet
        open={page.assignTarget != null}
        onClose={page.closeAssign}
        memberId={page.assignTarget?.id ?? ''}
        memberName={page.assignTarget?.name ?? ''}
      />
    </>
  );
};

export default CirclesPage;
