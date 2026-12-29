import React from 'react';
import RexRequestDetailModal from '~/features/rex-requests/ui/detail/RexRequestDetailModal';
import type { RexRequestRow } from '~/features/rex-requests/api/types';

type Props = {
  visible: boolean;
  embedded?: boolean;
  request: RexRequestRow | null;
  loading?: boolean;
  onClose: () => void;
  onUserPress?: (userId: string) => void;
  onEditRequest?: (requestId: string) => void;
  onOpenRex?: (rexId: string) => void;
};

function RexRequestDetailHost({ loading = false, ...rest }: Props) {
  if (!rest.request && !loading) return null;

  return <RexRequestDetailModal {...rest} />;
}

export default RexRequestDetailHost;
