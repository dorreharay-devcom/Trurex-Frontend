export const DIDIT_SESSION_FUNCTION = 'didit-session';

export const VERIFIED_POLLING = {
  attempts: 8,
  intervalMs: 2000,
} as const;

export const DIDIT_SESSION_HTTP_STATUS = {
  alreadyVerified: 409,
  unavailable: 502,
} as const;
