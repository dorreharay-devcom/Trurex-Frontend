import LegalDocumentPage from '~/pages/legal';
import { PRIVACY_POLICY } from '~/features/auth/config/legalDocuments';

export default function PrivacyRoute() {
  return <LegalDocumentPage document={PRIVACY_POLICY} />;
}
