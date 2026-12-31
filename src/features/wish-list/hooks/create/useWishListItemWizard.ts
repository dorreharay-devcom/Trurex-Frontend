import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '~/features/auth/providers';
import { useSelectionSet } from '~/features/collections/hooks/common/useSelectionSet';
import { WishListApi } from '~/features/wish-list/api/wishListApi';
import { WishListMediaApi } from '~/features/wish-list/api/wishListMediaApi';
import { WISH_LIST_QUERY_KEYS } from '~/features/wish-list/config/queryKeys';
import { WISH_LIST_STEP_ORDER } from '~/features/wish-list/config/steps';
import { canProceedWishListStep } from '~/features/wish-list/lib/steps';
import {
  replacedOwnFiles,
  wishListCoverPath,
  wishListItemMedia,
} from '~/features/wish-list/lib/wishListMedia';
import { wishListWizardValues } from '~/features/wish-list/lib/wizardPrefill';
import type { WishListWizardPrefill } from '~/features/wish-list/types/wizardPrefill';
import type { RexVideo } from '~/shared/types/rexMedia';
import { toastError } from '~/shared/lib/appToast';
import { unknownErrorMessage } from '~/shared/lib/data/guards';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { useMediaUploadQueue } from '~/features/rex-create/hooks/useMediaUploadQueue';

export function useWishListItemWizard(prefill: WishListWizardPrefill | null) {
  const isEditMode = prefill?.kind === 'edit';
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const userId = user?.id;

  const [stepIndex, setStepIndex] = useState(0);
  const stepId = WISH_LIST_STEP_ORDER[stepIndex];

  const [initial] = useState(() => wishListWizardValues(prefill));
  const [brandName, setBrandName] = useState(initial.brandName);
  const [productName, setProductName] = useState(initial.productName);
  const [size, setSize] = useState(initial.size);
  const [colour, setColour] = useState(initial.colour);
  const [note, setNote] = useState(initial.note);
  const [photoPaths, setPhotoPaths] = useState<string[]>(initial.media.photoPaths);
  const [videos, setVideos] = useState<RexVideo[]>(initial.media.videos);
  const coverPath = wishListCoverPath({ photoPaths, videos });
  const mediaUploads = useMediaUploadQueue({
    bucket: REX_IMAGES_BUCKET,
    setPhotos: setPhotoPaths,
    setVideos,
  });

  const tags = useSelectionSet(initial.tags);

  const [submitting, setSubmitting] = useState(false);

  const canProceed = canProceedWishListStep(stepId, {
    brandName,
    mediaUploading: mediaUploads.uploading,
  });

  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === WISH_LIST_STEP_ORDER.length - 1;

  const goNext = () => {
    if (!canProceed) return;
    setStepIndex((i) => Math.min(i + 1, WISH_LIST_STEP_ORDER.length - 1));
  };
  const goBack = () => setStepIndex((i) => Math.max(i - 1, 0));

  const submit = async (): Promise<boolean> => {
    setSubmitting(true);
    try {
      if (!userId) throw new Error('Sign in to save your Wishlist.');
      const media = await WishListMediaApi.copyToUserFolder({ photoPaths, videos }, userId);
      const fields = {
        brandName: brandName.trim(),
        productName: productName.trim() || null,
        size: size.trim() || null,
        colour: colour.trim() || null,
        note: note.trim() || null,
        tags: [...tags.selected],
        photoPaths: media.photoPaths,
        videos: media.videos,
      };
      if (prefill?.kind === 'edit') {
        await WishListApi.updateWishListItem({ id: prefill.item.id, ...fields });
        void WishListMediaApi.removeFiles(
          replacedOwnFiles(wishListItemMedia(prefill.item), media, userId),
        );
      } else {
        await WishListApi.addToWishList({
          ...fields,
          sourceRexId: prefill?.kind === 'fromRex' ? prefill.sourceRexId : null,
        });
      }
      void queryClient.invalidateQueries({ queryKey: WISH_LIST_QUERY_KEYS.mine });
      return true;
    } catch (e) {
      toastError(
        isEditMode ? "Couldn't save changes" : "Couldn't add to Wishlist",
        unknownErrorMessage(e, 'Try again.'),
      );
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return {
    stepId,
    stepIndex,
    isFirstStep,
    isLastStep,
    canProceed,
    goNext,
    goBack,
    submitting,
    submit,
    isEditMode,
    brandName,
    setBrandName,
    productName,
    setProductName,
    size,
    setSize,
    colour,
    setColour,
    note,
    setNote,
    tags,
    coverPath,
    photoPaths,
    setPhotoPaths,
    videos,
    setVideos,
    mediaUploads,
  };
}

export type WishListWizardFlow = ReturnType<typeof useWishListItemWizard>;
