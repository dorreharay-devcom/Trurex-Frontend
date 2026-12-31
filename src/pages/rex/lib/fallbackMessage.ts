import type { RexPageState } from '~/pages/rex/hooks/useRexPage';

export function rexFallbackMessage({
  rexId,
  recommendation,
  isPending,
  isError,
}: RexPageState): string | null {
  if (!rexId) return 'Missing recommendation link.';
  if (isError) return "Couldn't open this recommendation.";
  if (!isPending && recommendation == null) return 'Recommendation not found.';
  return null;
}
