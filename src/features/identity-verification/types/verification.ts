export type DiditSession = {
  sessionToken: string;
  sessionId: string;
  url: string;
};

export type DiditOutcome =
  | { kind: 'approved' }
  | { kind: 'pending' }
  | { kind: 'declined' }
  | { kind: 'cancelled' }
  | { kind: 'failed'; message: string | null };

export type VerificationRun = {
  outcome: DiditOutcome;
  verified: boolean;
};

export type VerificationFeedback = {
  tone: 'success' | 'info' | 'error';
  title: string;
  message?: string;
};

export type IdentityVerificationState =
  | 'loading'
  | 'unknown'
  | 'unverified'
  | 'verifying'
  | 'verified';

export type DiditSessionErrorKind = 'alreadyVerified' | 'unavailable' | 'unknown';
