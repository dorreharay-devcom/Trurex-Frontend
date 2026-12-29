import LegalDocumentPage from '~/pages/legal';
import { TERMS_OF_USE } from '~/features/auth/config/legalDocuments';

export default function TermsRoute() {
  return <LegalDocumentPage document={TERMS_OF_USE} />;
}
