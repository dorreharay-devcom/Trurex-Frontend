import { useCallback, useRef } from 'react';
import { discardDraftRexData } from '~/features/rex-create/api/rexCreateApi';
import { clearCreateWizardDraft } from '~/features/rex-create/lib/createWizardDraft';

type UseDraftDiscardArgs = {
  closeModal: () => void;
  cancelPendingSave?: () => void;
  resetWizard?: () => void;
};

export function useDraftDiscard({
  closeModal,
  cancelPendingSave,
  resetWizard,
}: UseDraftDiscardArgs) {
  const postedSuccessfullyRef = useRef(false);

  const wipeLocalDraft = useCallback(() => {
    cancelPendingSave?.();
    void clearCreateWizardDraft();
    resetWizard?.();
  }, [cancelPendingSave, resetWizard]);

  const markPosted = useCallback(() => {
    postedSuccessfullyRef.current = true;
    wipeLocalDraft();
  }, [wipeLocalDraft]);

  const abandonDraftAndClose = useCallback(() => {
    if (!postedSuccessfullyRef.current) {
      void discardDraftRexData().catch(() => {});
      cancelPendingSave?.();
      void clearCreateWizardDraft();
    }
    closeModal();
  }, [cancelPendingSave, closeModal]);

  return { markPosted, abandonDraftAndClose };
}
