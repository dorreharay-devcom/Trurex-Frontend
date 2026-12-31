export const MENTION_QUERY_KEYS = {
  candidates: (query: string | null) => ['mentionCandidates', query] as const,
};
