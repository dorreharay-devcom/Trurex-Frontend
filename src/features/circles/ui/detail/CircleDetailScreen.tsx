import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useAuth } from '~/features/auth/providers';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { useCircleDetail } from '~/features/circles/hooks/detail/useCircleDetail';
import { useDeleteCircle } from '~/features/circles/hooks/detail/useDeleteCircle';
import { useEditCircle } from '~/features/circles/hooks/detail/useEditCircle';
import { useCircleMembers } from '~/features/circles/hooks/data/useCircleMembers';
import { useCircleMembership } from '~/features/circles/hooks/useCircleMembership';
import {
  DELETE_CIRCLE_CONFIRM_MESSAGE,
  canEditOrDeleteUserCircle,
  getCircleUiPolicy,
} from '~/features/circles/lib/circlePolicy';
import AddToCircleSection from '~/features/circles/ui/detail/AddToCircleSection';
import CircleDetailSkeleton from '~/features/circles/ui/detail/CircleDetailSkeleton';
import CircleSummaryHeader from '~/features/circles/ui/detail/CircleSummaryHeader';
import EditCircleModal from '~/features/circles/ui/detail/EditCircleModal';
import MembersSection from '~/features/circles/ui/detail/MembersSection';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import ActionMenu, { MoreOptionsButton } from '~/features/rex-detail/ui/common/ActionMenu';
import { Pencil, Trash2 } from 'lucide-react-native';
import DestructiveActionConfirmModal from '~/shared/ui/destructive-confirm/DestructiveActionConfirmModal';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';

type Props = {
  circleId: string;
  onBack: () => void;
  onUserPress?: (userId: string) => void;
};

const CircleDetailScreen = ({ circleId, onBack, onUserPress }: Props) => {
  const { user } = useAuth();
  const { activeProfileId } = useAccountMode();
  const detail = useCircleDetail(circleId, Boolean(user), onBack);
  const { circle, displayRow } = detail;
  const { members, loading: membersLoading } = useCircleMembers(circleId, Boolean(user));
  const membership = useCircleMembership(circleId);
  const edit = useEditCircle(circle);
  const remove = useDeleteCircle(circle, onBack);
  const [menuOpen, setMenuOpen] = useState(false);

  const memberIds = useMemo(() => new Set(members.map((m) => m.user_id)), [members]);
  const listedMembers = useMemo(
    () => members.filter((m) => m.user_id !== activeProfileId),
    [members, activeProfileId],
  );

  if (!circle || !displayRow) {
    return (
      <>
        <DetailTopBar onBack={onBack} />
        {detail.isLoading ? <CircleDetailSkeleton /> : null}
        {detail.isError ? (
          <View className="px-4 pt-6">
            <QueryErrorState title="Couldn't load circle" onRetry={detail.retry} />
          </View>
        ) : null}
      </>
    );
  }

  const policy = getCircleUiPolicy(circle);
  const canManage = canEditOrDeleteUserCircle(circle, activeProfileId);
  const canRemoveMembers = Boolean(
    circle.owner_id === activeProfileId && policy.allowOwnerRemoveMemberRpc,
  );

  return (
    <>
      <DetailTopBar onBack={onBack}>
        {canManage ? (
          <ActionMenu
            items={[
              { key: 'edit', icon: Pencil, label: 'Edit circle', onPress: edit.openForCircle },
              {
                key: 'delete',
                icon: Trash2,
                label: 'Delete circle',
                destructive: true,
                onPress: remove.request,
              },
            ]}
            open={menuOpen}
            onOpenChange={setMenuOpen}
            trigger={<MoreOptionsButton onPress={() => setMenuOpen((open) => !open)} />}
          />
        ) : null}
      </DetailTopBar>
      <ScrollView
        className="flex-1 w-full"
        contentContainerStyle={webContainerStyle}
        contentContainerClassName="w-full px-4 pb-16 pt-6"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <CircleSummaryHeader
          circle={circle}
          displayRow={displayRow}
          memberCount={membersLoading ? null : listedMembers.length}
        />

        <MembersSection
          members={listedMembers}
          loading={membersLoading}
          canRemove={canRemoveMembers}
          removingMemberId={membership.removingMemberId}
          onRemove={membership.removeMember}
          onUserPress={onUserPress}
        />

        {policy.showConnectionsAddPanel && (
          <AddToCircleSection
            userId={activeProfileId}
            memberIds={memberIds}
            addingMemberId={membership.addingMemberId}
            onAddMember={membership.addMember}
            onUserPress={onUserPress}
          />
        )}
      </ScrollView>

      <EditCircleModal edit={edit} />

      <DestructiveActionConfirmModal
        visible={remove.confirmOpen}
        title="Delete circle?"
        message={DELETE_CIRCLE_CONFIRM_MESSAGE}
        confirmLabel="Delete"
        pending={remove.pending}
        onCancel={remove.dismiss}
        onConfirm={remove.commit}
      />
    </>
  );
};

export default CircleDetailScreen;
