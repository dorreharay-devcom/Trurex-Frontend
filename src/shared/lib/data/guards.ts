import { RELATIONSHIP_STATUS, type RelationshipStatus } from '~/shared/config/relationshipStatus';

export const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

export const isPositiveFiniteNumber = (value: unknown): value is number =>
  isFiniteNumber(value) && value > 0;

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isNonEmptyString = (value: unknown): value is string =>
  isString(value) && value.length > 0;

export const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';

export const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export function isOneOf<T extends string>(values: readonly T[]): (value: unknown) => value is T {
  const allowed = new Set<string>(values);
  return (value: unknown): value is T => isString(value) && allowed.has(value);
}

export const optStr = (value: unknown): string | null => (isString(value) ? value : null);

export const optStrUndef = (value: unknown): string | undefined =>
  isString(value) ? value : undefined;

export const trimmedString = (value: unknown): string => (isString(value) ? value.trim() : '');

export const coerceId = (value: unknown): string => {
  if (value == null) return '';
  return isString(value) ? value : String(value);
};

export const coerceNonEmptyId = (value: unknown): string | null => {
  const id = coerceId(value);
  return id.length > 0 ? id : null;
};

export const finiteNum = (value: unknown, fallback = 0): number =>
  isFiniteNumber(value) ? value : fallback;

export function unknownAsArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data == null) return [];
  return [data as T];
}

const HEX_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isHexUuidString(value: string): boolean {
  return HEX_UUID_RE.test(value);
}

const STRICT_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isStrictUuid(value: string): boolean {
  return STRICT_UUID_RE.test(value);
}

function parseFiniteNumber(raw: unknown): number | null {
  if (isFiniteNumber(raw)) return raw;
  const trimmed = trimmedString(raw);
  const parsed = trimmed === '' ? null : Number(trimmed);
  return isFiniteNumber(parsed) ? parsed : null;
}

export function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

const isFiniteNumberWithin =
  (min: number, max: number) =>
  (value: unknown): value is number =>
    isFiniteNumber(value) && value >= min && value <= max;

function valuesAt(record: Record<string, unknown>, keys: string[]): unknown[] {
  return keys.map((key) => record[key]);
}

function parsedNumbersAt(record: Record<string, unknown>, keys: string[]): (number | null)[] {
  return valuesAt(record, keys).map(parseFiniteNumber);
}

export function firstNonEmptyString(
  record: Record<string, unknown>,
  ...keys: string[]
): string | null {
  return (
    valuesAt(record, keys)
      .filter((raw) => raw != null)
      .map((raw) => String(raw).trim())
      .find(isNonEmptyString) ?? null
  );
}

export function optionalFiniteNumber(
  record: Record<string, unknown>,
  ...keys: string[]
): number | undefined {
  return parsedNumbersAt(record, keys).find(isFiniteNumber);
}

export function firstFiniteNumber(
  record: Record<string, unknown>,
  fallback: number,
  ...keys: string[]
): number {
  return optionalFiniteNumber(record, ...keys) ?? fallback;
}

export function firstPositiveFiniteNumber(
  record: Record<string, unknown>,
  ...keys: string[]
): number | undefined {
  return parsedNumbersAt(record, keys).find(isPositiveFiniteNumber);
}

export function firstFiniteNumberInInclusiveRange(
  record: Record<string, unknown>,
  min: number,
  max: number,
  ...keys: string[]
): number | null {
  return parsedNumbersAt(record, keys).find(isFiniteNumberWithin(min, max)) ?? null;
}

export function optionalBoolean(
  record: Record<string, unknown>,
  ...keys: string[]
): boolean | undefined {
  return valuesAt(record, keys).find(isBoolean);
}

export function firstBoolean(record: Record<string, unknown>, ...keys: string[]): boolean {
  return optionalBoolean(record, ...keys) ?? false;
}

export function omitUndefined<T extends Record<string, unknown>>(record: T): Partial<T> {
  const entries = Object.entries(record).filter(([, value]) => value !== undefined);
  return Object.fromEntries(entries) as Partial<T>;
}

function coerceUnknownArray(value: unknown): unknown[] | null {
  if (Array.isArray(value)) return value;
  if (!isString(value)) return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith('[')) return null;
  try {
    const parsed: unknown = JSON.parse(trimmed);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function coerceStringList(value: unknown): string[] {
  const raw = coerceUnknownArray(value);
  if (raw == null) return [];
  return raw.map((item) => String(item).trim()).filter((item) => item.length > 0);
}

export function firstRecord(value: unknown): Record<string, unknown> | null {
  const [candidate] = Array.isArray(value) ? value : [value];
  return isPlainObject(candidate) ? candidate : null;
}

export function rowsTotalCount(
  rows: readonly { total_count?: number | null }[],
): number | undefined {
  const [first] = rows;
  return first?.total_count ?? undefined;
}

export function nextPageOffset(
  lastPage: readonly unknown[],
  allPages: readonly unknown[][],
  pageLimit: number,
): number | undefined {
  if (lastPage.length !== pageLimit) return undefined;
  return allPages.length * pageLimit;
}

const isRelationshipStatus = isOneOf(Object.values(RELATIONSHIP_STATUS));

export function parseRelationshipStatus(value: unknown): RelationshipStatus | null {
  return isRelationshipStatus(value) ? value : null;
}

export function isHttpUrl(s: string): boolean {
  return /^https?:\/\//i.test(s.trim());
}

const URL_WITH_SCHEME_RE = /^[a-z][a-z\d+\-.]*:\/\//i;

export function normalizeWebsiteUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (isHttpUrl(trimmed)) return trimmed;
  if (URL_WITH_SCHEME_RE.test(trimmed)) return null;
  return `https://${trimmed}`;
}

export function unknownErrorMessage(error: unknown, fallback: string): string {
  return isPlainObject(error) && isNonEmptyString(error.message) ? error.message : fallback;
}

export const unknownErrorCode = (error: unknown): string | undefined =>
  isPlainObject(error) ? optStrUndef(error.code) : undefined;
