import type { DiditSession } from '~/features/identity-verification/types/verification';
import { firstNonEmptyString, isHttpUrl, isPlainObject } from '~/shared/lib/data/guards';

export function toDiditSession(data: unknown): DiditSession {
  const record = isPlainObject(data) ? data : {};
  const sessionToken = firstNonEmptyString(record, 'session_token');
  const sessionId = firstNonEmptyString(record, 'session_id');
  const url = firstNonEmptyString(record, 'url');
  if (!sessionToken || !sessionId || !url || !isHttpUrl(url)) {
    throw new Error('Please try again.');
  }
  return { sessionToken, sessionId, url };
}
