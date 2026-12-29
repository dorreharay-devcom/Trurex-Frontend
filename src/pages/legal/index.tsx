import React, { type ReactNode } from 'react';
import { useAuth } from '~/features/auth/providers';
import type { LegalDocumentContent } from '~/features/auth/config/legalDocuments';
import { useLeaveLegalDocument } from '~/features/auth/hooks/useLeaveLegalDocument';
import LegalDocumentBody from '~/features/auth/ui/legal/LegalDocumentBody';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import PageSheet from '~/widgets/PageSheet';
import SheetPage from '~/widgets/SheetPage';
import { TAB } from '~/shared/config/mainTabs';

type Props = {
  document: LegalDocumentContent;
};

function LegalDocumentPage({ document }: Props) {
  const { session } = useAuth();
  const onLeave = useLeaveLegalDocument();

  const sheet = (close: () => void): ReactNode => (
    <>
      <DetailTopBar onBack={close} title={document.title} />
      <LegalDocumentBody document={document} />
    </>
  );

  return session ? (
    <SheetPage currentTab={TAB.profile} onClose={onLeave}>
      {sheet}
    </SheetPage>
  ) : (
    <PageSheet onClose={onLeave}>{sheet}</PageSheet>
  );
}

export default LegalDocumentPage;
