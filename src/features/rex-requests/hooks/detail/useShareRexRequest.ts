import { useCallback } from 'react';
import { buildShareUrl, shareOrCopyLink, type ShareLinkContent } from '~/shared/lib/share';

const APP_NAME = 'TruRex';

export type RexRequestShareInput = { id: string; lookingForText: string };

export function getRexRequestShareUrl(requestId: string): string {
  return buildShareUrl(`/rex-request/${encodeURIComponent(requestId)}`);
}

export function buildRexRequestShareContent(request: RexRequestShareInput): ShareLinkContent {
  const url = getRexRequestShareUrl(request.id);
  const title = request.lookingForText;
  const head = `A Rex Request on ${APP_NAME}: "${title}"`;
  const message = url ? `${head}\n${url}` : head;
  return { title, message, mobileMessage: head, url };
}

export function useShareRexRequest() {
  const shareRexRequest = useCallback(
    (request: RexRequestShareInput) =>
      shareOrCopyLink({ ...buildRexRequestShareContent(request), title: 'Rex Request' }),
    [],
  );

  return { shareRexRequest };
}
