import React from 'react';
import { ActivityIndicator, KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useEditProfile } from '~/features/profile/hooks/edit/useEditProfile';
import EditProfileAvatar from '~/features/profile/ui/edit/EditProfileAvatar';
import EditProfileBasics from '~/features/profile/ui/edit/EditProfileBasics';
import EditProfileCurrently from '~/features/profile/ui/edit/EditProfileCurrently';
import EditProfileDangerZone from '~/features/profile/ui/edit/EditProfileDangerZone';
import { Theme } from '~/shared/theme/Theme';
import { KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT } from '~/shared/config/keyboard';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import { Button } from '~/shared/ui/primitives/Button';
import DestructiveActionConfirmModal from '~/shared/ui/destructive-confirm/DestructiveActionConfirmModal';

type Props = {
  onClose: () => void;
  onOpenBlockedUsers: () => void;
};

const EditProfile = ({ onClose, onOpenBlockedUsers }: Props) => {
  const form = useEditProfile({ onClose });
  const { fields, avatar, blocked, account } = form;

  const topBar = (
    <DetailTopBar onBack={onClose} title="Edit profile">
      {form.loading ? null : (
        <Button
          title="Save"
          onPress={() => void form.save()}
          loading={form.saving}
          disabled={form.saving}
          className="px-4 py-2"
        />
      )}
    </DetailTopBar>
  );

  if (form.loading) {
    return (
      <>
        {topBar}
        <View className="h-96 items-center justify-center">
          <ActivityIndicator color={Theme.colors.primary} />
        </View>
      </>
    );
  }

  const actionsDisabled = form.saving || account.pending;

  return (
    <>
      {topBar}
      <KeyboardAvoidingView
        behavior={KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT}
        className="min-h-0 flex-1"
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          contentContainerStyle={webContainerStyle}
          contentContainerClassName="gap-6 px-4 pb-16 pt-6"
        >
          <EditProfileAvatar
            displayName={fields.displayName}
            pendingAvatar={avatar.pending}
            currentAvatarUrl={avatar.currentUrl}
            uploading={avatar.uploading}
            onPick={() => void avatar.pick()}
            onClear={avatar.clear}
          />

          <EditProfileBasics
            displayName={fields.displayName}
            onDisplayNameChange={fields.setDisplayName}
            handle={fields.handle}
            onHandleChange={fields.setHandle}
            bio={fields.bio}
            onBioChange={fields.setBio}
            location={fields.location}
            onLocationChange={fields.setLocation}
          />

          <EditProfileCurrently
            currently={fields.currently}
            onChangeField={fields.setCurrentlyField}
          />

          <EditProfileDangerZone
            deleteCopy={account.copy}
            blockedCount={blocked.count}
            disabled={actionsDisabled}
            onOpenBlockedUsers={onOpenBlockedUsers}
            onDeleteAccount={account.openConfirm}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      <DestructiveActionConfirmModal
        visible={account.confirmVisible}
        title={account.copy.title}
        message={account.copy.message}
        confirmLabel={account.copy.action}
        pending={account.pending}
        onCancel={account.closeConfirm}
        onConfirm={() => void account.confirm()}
      />
    </>
  );
};

export default EditProfile;
