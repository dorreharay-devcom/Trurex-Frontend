import { isStrictUuid, trimmedString } from '~/shared/lib/data/guards';

export function firstRouteParam(value: string | string[] | undefined): string | undefined {
  const [raw] = Array.isArray(value) ? value : [value];
  return trimmedString(raw) || undefined;
}

export function parseOptionalRouteId(value: string | string[] | undefined): string | null {
  const id = firstRouteParam(value);
  return id && isStrictUuid(id) ? id : null;
}

export function searchParam(value: string | null): string | undefined {
  return value || undefined;
}
