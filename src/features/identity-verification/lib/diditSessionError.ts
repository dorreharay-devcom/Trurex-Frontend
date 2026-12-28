import { FunctionsHttpError } from '@supabase/supabase-js';
import { DIDIT_SESSION_HTTP_STATUS } from '~/features/identity-verification/config/verification';
import type { DiditSessionErrorKind } from '~/features/identity-verification/types/verification';

const ERROR_KIND_BY_STATUS: ReadonlyMap<unknown, DiditSessionErrorKind> = new Map([
  [DIDIT_SESSION_HTTP_STATUS.alreadyVerified, 'alreadyVerified'],
  [DIDIT_SESSION_HTTP_STATUS.unavailable, 'unavailable'],
]);

export function diditSessionErrorKind(error: unknown): DiditSessionErrorKind {
  if (!(error instanceof FunctionsHttpError)) return 'unknown';
  return ERROR_KIND_BY_STATUS.get(error.context?.status) ?? 'unknown';
}
