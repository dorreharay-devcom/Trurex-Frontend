import React from 'react';
import { BadgeCheck, ScanFace } from 'lucide-react-native';
import { IDENTITY_VERIFICATION_ROW_COPY } from '~/features/identity-verification/config/copy';
import { useIdentityVerification } from '~/features/identity-verification/hooks/useIdentityVerification';
import { VerifiedBadge } from '~/shared/ui/primitives/VerifiedBadge';
import SettingsRow from './SettingsRow';

type Props = {
  divider?: boolean;
};

function IdentityVerificationRow({ divider }: Props) {
  const { state, start } = useIdentityVerification();

  if (state === 'unknown') return null;

  const copy = IDENTITY_VERIFICATION_ROW_COPY[state];

  if (state === 'verified') {
    return (
      <SettingsRow
        icon={BadgeCheck}
        label={copy.label}
        hint={copy.hint}
        divider={divider}
        trailing={<VerifiedBadge size={18} />}
      />
    );
  }

  return (
    <SettingsRow
      icon={ScanFace}
      label={copy.label}
      hint={copy.hint}
      divider={divider}
      disabled={state === 'verifying'}
      onPress={start}
    />
  );
}

export default IdentityVerificationRow;
