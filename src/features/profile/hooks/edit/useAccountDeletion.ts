import { useAuth } from '~/features/auth/providers';
import { ACCOUNT_KIND } from '~/features/business-account/config/accountKind';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { useDeleteBusinessProfile } from '~/features/business-account/hooks/useDeleteBusinessProfile';
import { DELETE_PROFILE_COPY } from '~/features/profile/config/deleteProfile';
import { useDeleteAccount } from '~/features/profile/hooks/edit/useDeleteAccount';

export function useAccountDeletion({ onDeleted }: { onDeleted: () => void }) {
  const { signOut } = useAuth();
  const { kind, isBusinessMode } = useAccountMode();
  const deleteAccount = useDeleteAccount({ signOut, onDeleted });
  const deleteBusinessProfile = useDeleteBusinessProfile({ onDeleted });
  const deletesBusinessProfile = kind === ACCOUNT_KIND.converted && isBusinessMode;
  const deletion = deletesBusinessProfile ? deleteBusinessProfile : deleteAccount;

  return {
    copy: deletesBusinessProfile ? DELETE_PROFILE_COPY.business : DELETE_PROFILE_COPY.account,
    confirmVisible: deletion.confirmVisible,
    pending: deletion.pending,
    openConfirm: deletion.openConfirm,
    closeConfirm: deletion.closeConfirm,
    confirm: deletion.confirm,
  };
}
