import { ApiTimeoutError } from '~/shared/api/fetchWithTimeout';
import {
  isFiniteNumber,
  isPlainObject,
  isString,
  unknownErrorCode,
  unknownErrorMessage,
} from '~/shared/lib/data/guards';

const RATE_LIMIT_MESSAGE = 'Too many requests. Please try again later.';
const TIMEOUT_MESSAGE = 'Request timed out. Check your connection and try again.';

const TOO_MANY_REQUESTS_STATUS = 429;
const TIMEOUT_CODE = 'TIMEOUT';
const HTTP_STATUS_FIELDS = ['status', 'statusCode'] as const;
const RATE_LIMIT_MESSAGE_HINTS = ['rate limit', 'too many requests', 'over_email_send_rate_limit'];
const TIMEOUT_MESSAGE_HINTS = ['timed out', 'timeout'];

function asHttpStatus(value: unknown): number | undefined {
  const parsed = isString(value) ? Number(value) : value;
  return isFiniteNumber(parsed) ? parsed : undefined;
}

export function httpStatusOf(error: unknown): number | undefined {
  if (!isPlainObject(error)) return undefined;
  return HTTP_STATUS_FIELDS.map((field) => asHttpStatus(error[field])).find(isFiniteNumber);
}

function lowerCaseMessage(error: unknown): string {
  return unknownErrorMessage(error, '').toLowerCase();
}

function mentionsAny(text: string, hints: readonly string[]): boolean {
  return hints.some((hint) => text.includes(hint));
}

function isRateLimitCode(code: string): boolean {
  return code.includes('rate_limit') || code === '429';
}

export function isRateLimitError(error: unknown): boolean {
  return (
    httpStatusOf(error) === TOO_MANY_REQUESTS_STATUS ||
    isRateLimitCode((unknownErrorCode(error) ?? '').toLowerCase()) ||
    mentionsAny(lowerCaseMessage(error), RATE_LIMIT_MESSAGE_HINTS)
  );
}

export function isTimeoutError(error: unknown): boolean {
  return (
    error instanceof ApiTimeoutError ||
    unknownErrorCode(error) === TIMEOUT_CODE ||
    mentionsAny(lowerCaseMessage(error), TIMEOUT_MESSAGE_HINTS)
  );
}

export function userFacingNetworkErrorMessage(error: unknown, fallback: string): string {
  if (isTimeoutError(error)) return TIMEOUT_MESSAGE;
  if (isRateLimitError(error)) return RATE_LIMIT_MESSAGE;
  return unknownErrorMessage(error, fallback);
}
