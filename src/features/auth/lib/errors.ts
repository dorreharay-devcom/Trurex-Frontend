import type { AuthSessionData } from '~/shared/types/auth';
import { isPlainObject, isString, optStr } from '~/shared/lib/data/guards';
import {
  isRateLimitError,
  isTimeoutError,
  userFacingNetworkErrorMessage,
} from '~/shared/lib/errors/network';

export const AuthErrorCode = {
  InvalidCredentials: 'invalid_credentials',
  EmailNotConfirmed: 'email_not_confirmed',
  UserNotFound: 'user_not_found',
  SignupDisabled: 'signup_disabled',
  UserAlreadyExists: 'user_already_exists',
  EmailExists: 'email_exists',
  WeakPassword: 'weak_password',
  OverEmailSendRateLimit: 'over_email_send_rate_limit',
} as const;

export const EMAIL_ALREADY_USED_MESSAGE = 'This email is already used.';

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  [AuthErrorCode.InvalidCredentials]: 'Invalid email or password. Please try again.',
  [AuthErrorCode.EmailNotConfirmed]: 'Please verify your email before signing in.',
  [AuthErrorCode.UserNotFound]: 'No account found with this email.',
  [AuthErrorCode.SignupDisabled]: 'Sign up is currently disabled.',
  [AuthErrorCode.UserAlreadyExists]: EMAIL_ALREADY_USED_MESSAGE,
  [AuthErrorCode.EmailExists]: EMAIL_ALREADY_USED_MESSAGE,
  [AuthErrorCode.WeakPassword]: 'Password is too weak. Please use a stronger password.',
  [AuthErrorCode.OverEmailSendRateLimit]: 'Too many requests. Please try again later.',
};

const INVALID_LOGIN_CREDENTIALS_MESSAGE = 'Invalid login credentials';
const FALLBACK_ERROR_MESSAGE = 'An unexpected error occurred.';

type AuthErrorFields = { code: string; message: string };

function authErrorFields(error: unknown): AuthErrorFields {
  const err: Record<string, unknown> = isPlainObject(error) ? error : {};
  const detail: Record<string, unknown> = isPlainObject(err.error) ? err.error : {};
  return {
    code: optStr(err.code) || optStr(detail.code) || '',
    message: optStr(err.message) || optStr(err.error_description) || optStr(err.error) || '',
  };
}

export function getErrorMessage(error: unknown): string {
  if (!error) return FALLBACK_ERROR_MESSAGE;
  if (isString(error)) return error;

  if (isTimeoutError(error) || isRateLimitError(error)) {
    return userFacingNetworkErrorMessage(error, FALLBACK_ERROR_MESSAGE);
  }

  const { code, message } = authErrorFields(error);
  if (AUTH_ERROR_MESSAGES[code]) return AUTH_ERROR_MESSAGES[code];
  if (message === INVALID_LOGIN_CREDENTIALS_MESSAGE) {
    return AUTH_ERROR_MESSAGES[AuthErrorCode.InvalidCredentials];
  }
  return message || FALLBACK_ERROR_MESSAGE;
}

type AuthFieldErrors = {
  email?: string;
  password?: string;
  displayName?: string;
  general?: string;
};

export function mapAuthError(error: unknown, setErrors: (errors: AuthFieldErrors) => void): void {
  const message = getErrorMessage(error);
  const normalized = message.toLowerCase();

  if (
    normalized.includes('email') ||
    normalized.includes('already exists') ||
    normalized.includes('user not found')
  ) {
    setErrors({ email: message });
    return;
  }
  if (normalized.includes('password') || normalized.includes('credential')) {
    setErrors({ password: message });
    return;
  }
  if (normalized.includes('name')) {
    setErrors({ displayName: message });
    return;
  }
  setErrors({ general: message });
}

export function isExistingAccountSignUp(data: AuthSessionData): boolean {
  return !data.session && data.user?.identities?.length === 0;
}
