export const RecoveryLinkErrorCode = {
  OtpExpired: 'otp_expired',
} as const;

export const ResetPasswordMessage = {
  linkExpired: 'This password reset link is invalid or has expired.',
  linkUnusable: 'This password reset link cannot be used.',
  requestNewLink: 'Please request a new password reset link from the sign in page.',
  verifyFailed: 'Could not verify the reset link. Try again.',
  openLinkFirst: 'Open the reset link from your email before setting a new password.',
  updatedTitle: 'Password updated',
  updatedBody: 'You can now sign in with your new password.',
} as const;
