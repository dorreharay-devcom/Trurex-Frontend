import LegalDocumentPage from '~/pages/legal';
import { COMMUNITY_GUIDELINES } from '~/features/auth/config/legalDocuments';

export default function CommunityGuidelinesRoute() {
  return <LegalDocumentPage document={COMMUNITY_GUIDELINES} />;
}
