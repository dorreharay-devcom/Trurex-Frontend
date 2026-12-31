import { isPlainObject, isString } from '~/shared/lib/data/guards';

const CREATED_ID_KEYS = ['id', 'rex_id', 'p_rex_id', 'rexId'] as const;

function nonEmptyTrimmed(value: unknown): string | null {
  return isString(value) ? value.trim() || null : null;
}

export function parseCreatedRexId(data: unknown): string | null {
  if (Array.isArray(data)) {
    const [firstRow] = data;
    return parseCreatedRexId(firstRow);
  }
  const idCandidates = isPlainObject(data) ? CREATED_ID_KEYS.map((key) => data[key]) : [data];
  return idCandidates.map(nonEmptyTrimmed).find(isString) ?? null;
}
