import type { RexRequestPageState } from '~/pages/rex-request/hooks/useRexRequestPage';

export function rexRequestFallbackMessage({
  requestId,
  request,
  isPending,
  isError,
}: RexRequestPageState): string | null {
  if (!requestId) return 'Missing request link.';
  if (isError) return "Couldn't open this request.";
  if (!isPending && request == null) return 'Request not found.';
  return null;
}
