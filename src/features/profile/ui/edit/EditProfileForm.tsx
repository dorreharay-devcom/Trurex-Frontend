import React from 'react';
import { KeyboardAvoidingView, ScrollView } from 'react-native';
import { useEditProfile } from '~/features/profile/hooks/edit/useEditProfile';
import type { ProfileUserRow } from '~/features/profile/types/profile';
import EditProfileAvatar from '~/features/profile/ui/edit/EditProfileAvatar';
import EditProfileBasics from '~/features/profile/ui/edit/EditProfileBasics';
import EditProfileCurrently from '~/features/profile/ui/edit/EditProfileCurrently';
import { KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT } from '~/shared/config/keyboard';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import { Button } from '~/shared/ui/primitives/Button';

type Props = {
  profile: ProfileUserRow;
  onClose: () => void;
};

const EditProfileForm = ({ profile, onClose }: Props) => {
  const { fields, avatar, saving, save } = useEditProfile({ profile, onClose });

  return (
    <>
      <DetailTopBar onBack={onClose} title="Edit profile">
        <Button
          title="Save"
          onPress={save}
          loading={saving}
          disabled={saving}
          className="px-4 py-2"
        />
      </DetailTopBar>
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
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

export default EditProfileForm;
