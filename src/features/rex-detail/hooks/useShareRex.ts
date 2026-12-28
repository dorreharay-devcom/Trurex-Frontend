import { useCallback } from 'react';
import type { Recommendation } from '~/shared/types/recommendation';
import { buildShareUrl, shareOrCopyLink, type ShareLinkContent } from '~/shared/lib/share';

const APP_NAME = 'TruRex';

export type RexShareInput = Pick<Recommendation, 'id' | 'title'>;

export function getRexShareUrl(rexId: string): string {
  return buildShareUrl(`/rex/${encodeURIComponent(rexId)}`);
}

export function buildRexShareContent(rec: RexShareInput): ShareLinkContent {
  const url = getRexShareUrl(rec.id);
  const title = rec.title;
  const head = `Check out "${title}" on ${APP_NAME}`;
  const message = url ? `${head}\n${url}` : head;
  return { title, message, mobileMessage: head, url };
}

export function useShareRex() {
  const shareRecommendation = useCallback(
    (rec: RexShareInput) => shareOrCopyLink(buildRexShareContent(rec)),
    [],
  );

  return { shareRecommendation };
}
