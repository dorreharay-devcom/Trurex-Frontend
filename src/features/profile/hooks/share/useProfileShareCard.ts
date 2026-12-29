import { useRef } from 'react';
import type { View } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { buildProfileShareUrl, profileShareSlug } from '~/features/profile/lib/share';
import { shareLinkLabel } from '~/features/profile/lib/shareCard';
import { shareProfileCard } from '~/features/profile/lib/shareProfileCard';
import type { ProfileData } from '~/features/profile/types/profile';
import { toastError, toastSuccess } from '~/shared/lib/appToast';
import { captureViewAsPng, saveImage } from '~/shared/lib/media/imageExport';
import { PhotoLibraryAccessError } from '~/shared/lib/media/imageExportErrors';
import { isWeb } from '~/shared/lib/ui/platform';

const SAVED_MESSAGE = isWeb ? 'Image downloaded' : 'Saved to your photos';

function toastSaveError(error: Error) {
  if (error instanceof PhotoLibraryAccessError) {
    toastError('Allow photo access', 'Turn on Photos access for TruRex in Settings to save it.');
    return;
  }
  toastError('Could not save image', 'Try again.');
}

export function useProfileShareCard(profile: ProfileData) {
  const cardRef = useRef<View>(null);
  const shareUrl = buildProfileShareUrl(profileShareSlug(profile));

  const save = useMutation({
    mutationFn: async () => saveImage(await captureViewAsPng(cardRef)),
    onSuccess: () => toastSuccess(SAVED_MESSAGE),
    onError: toastSaveError,
  });

  const share = useMutation({
    mutationFn: () => shareProfileCard({ card: cardRef, link: shareUrl }),
    onError: () => toastError('Could not share', 'Try again.'),
  });

  return {
    cardRef,
    linkLabel: shareLinkLabel(shareUrl),
    save: () => save.mutate(),
    saving: save.isPending,
    share: () => share.mutate(),
    sharing: share.isPending,
  };
}
