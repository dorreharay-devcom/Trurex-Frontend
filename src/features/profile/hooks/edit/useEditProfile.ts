import { useMutation } from '@tanstack/react-query';
import { Keyboard } from 'react-native';
import { useAuth } from '~/features/auth/providers';
import { useEditProfileAvatar } from '~/features/profile/hooks/edit/useEditProfileAvatar';
import { useEditProfileForm } from '~/features/profile/hooks/edit/useEditProfileForm';
import { toUpdateProfileInput } from '~/features/profile/lib/editProfilePayload';
import { ProfileApi } from '~/features/profile/api/profileApi';
import type { ProfileUserRow, UpdateProfileInput } from '~/features/profile/types/profile';
import { isWeb } from '~/shared/lib/ui/platform';
import { toastError } from '~/shared/lib/appToast';
import { didAccountFrozenMutationToast } from '~/shared/lib/errors/restriction';
import { photoUploadErrorMessage } from '~/shared/lib/media/photos/storageUpload';
import { assertOnlineForMutation } from '~/shared/lib/network/assertOnline';

type Params = {
  profile: ProfileUserRow;
  onClose: () => void;
};

type SaveProfileVariables = {
  userId: string;
  input: UpdateProfileInput;
};

export function useEditProfile({ profile, onClose }: Params) {
  const { user } = useAuth();
  const fields = useEditProfileForm(profile);
  const avatar = useEditProfileAvatar({
    userId: user?.id,
    setCurrentAvatarUrl: fields.setCurrentAvatarUrl,
  });

  const saveProfile = useMutation({
    mutationFn: async ({ userId, input }: SaveProfileVariables) => {
      await avatar.persist();
      await ProfileApi.update(userId, input);
    },
    onSuccess: () => onClose(),
    onError: (e) => {
      if (didAccountFrozenMutationToast(e)) return;
      toastError('Failed to save profile', photoUploadErrorMessage(e));
    },
    networkMode: 'always',
  });

  const save = () => {
    if (!user) return;
    if (!assertOnlineForMutation('Saving profile')) return;
    if (!isWeb) Keyboard.dismiss();
    saveProfile.mutate({ userId: user.id, input: toUpdateProfileInput(fields) });
  };

  return {
    saving: saveProfile.isPending,
    fields: {
      displayName: fields.displayName,
      setDisplayName: fields.setDisplayName,
      handle: fields.handle,
      setHandle: fields.setHandle,
      bio: fields.bio,
      setBio: fields.setBio,
      location: fields.location,
      setLocation: fields.setLocation,
      currently: fields.currently,
      setCurrentlyField: fields.setCurrentlyField,
    },
    avatar: {
      uploading: avatar.uploading,
      currentUrl: fields.currentAvatarUrl,
      pending: avatar.pendingAvatar,
      pick: avatar.pick,
      clear: avatar.clear,
    },
    save,
  };
}
