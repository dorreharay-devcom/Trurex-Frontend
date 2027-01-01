import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import type { LegalDocumentKind } from '~/features/auth/lib/openLegalDocument';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { useAccountDeletion } from '~/features/profile/hooks/edit/useAccountDeletion';
import { useBlockedUsers } from '~/features/profile/hooks/useBlockUser';
import DestructiveActionConfirmModal from '~/shared/ui/destructive-confirm/DestructiveActionConfirmModal';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { BookOpen, Shield, ShieldBan, FileText, UserPen, UserPlus } from '~/shared/ui/icons';
import IdentityVerificationRow from './IdentityVerificationRow';
import SettingsGroup from './SettingsGroup';
import SettingsRow from './SettingsRow';

type Props = {
  onOpenEditProfile: () => void;
  onOpenBlockedUsers: () => void;
  onOpenInviteFriends: () => void;
  onOpenLegal: (kind: LegalDocumentKind) => void;
  onAccountDeleted: () => void;
};

function blockedHint(count: number | undefined): string | undefined {
  if (count == null) return undefined;
  if (count === 0) return 'No one blocked';
  return `${count} blocked`;
}

function SettingsScreen({
  onOpenEditProfile,
  onOpenBlockedUsers,
  onOpenInviteFriends,
  onOpenLegal,
  onAccountDeleted,
}: Props) {
  const { activeProfileId } = useAccountMode();
  const blockedUsers = useBlockedUsers(activeProfileId);
  const deletion = useAccountDeletion({ onDeleted: onAccountDeleted });

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={webContainerStyle}
        contentContainerClassName="gap-6 px-4 pb-16 pt-6"
      >
        <SettingsGroup title="Account">
          <SettingsRow icon={UserPen} label="Edit profile" onPress={onOpenEditProfile} />
          <IdentityVerificationRow divider />
          <SettingsRow
            icon={ShieldBan}
            label="Blocked users"
            hint={blockedHint(blockedUsers.data?.length)}
            hintLoading={blockedUsers.isPending}
            divider
            onPress={onOpenBlockedUsers}
          />
        </SettingsGroup>

        <SettingsGroup title="Community">
          <SettingsRow
            icon={UserPlus}
            label="Invite friends"
            hint="Share your code and earn rewards"
            onPress={onOpenInviteFriends}
          />
        </SettingsGroup>

        <SettingsGroup title="About">
          <SettingsRow
            icon={FileText}
            label="Terms of service"
            onPress={() => onOpenLegal('terms')}
          />
          <SettingsRow
            icon={Shield}
            label="Privacy policy"
            divider
            onPress={() => onOpenLegal('privacy')}
          />
          <SettingsRow
            icon={BookOpen}
            label="Community guidelines"
            divider
            onPress={() => onOpenLegal('communityGuidelines')}
          />
        </SettingsGroup>

        <View className="gap-2">
          <TouchableOpacity
            onPress={deletion.openConfirm}
            activeOpacity={0.7}
            disabled={deletion.pending}
            accessibilityRole="button"
            className="items-center rounded-xl border border-border bg-card py-3.5 disabled:opacity-50"
          >
            <Text className="text-[15px] font-medium text-destructive">{deletion.copy.action}</Text>
          </TouchableOpacity>
          <Text className="px-1 text-center text-xs text-muted-foreground">
            {deletion.copy.hint}
          </Text>
        </View>
      </ScrollView>

      <DestructiveActionConfirmModal
        visible={deletion.confirmVisible}
        title={deletion.copy.title}
        message={deletion.copy.message}
        confirmLabel={deletion.copy.action}
        pending={deletion.pending}
        onCancel={deletion.closeConfirm}
        onConfirm={() => void deletion.confirm()}
      />
    </>
  );
}

export default SettingsScreen;
