import { isWeb } from '~/shared/lib/ui/platform';

export type RecoveryLinkError = {
  code: string | null;
  description: string | null;
};

function locationTokenSource(): string {
  if (!isWeb) return '';
  return `${window.location.search}${window.location.hash}`;
}

function parseLocationAuthParams(): URLSearchParams {
  if (!isWeb) return new URLSearchParams();
  return new URLSearchParams(
    `${window.location.search.replace(/^\?/, '')}&${window.location.hash.replace(/^#/, '')}`,
  );
}

function readPasswordRecoveryFromLocation(): boolean {
  if (!isWeb) return false;
  const tokenSource = locationTokenSource();
  if (tokenSource.includes('type=recovery') || tokenSource.includes('type%3Drecovery')) {
    return true;
  }
  const onResetPath = window.location.pathname.includes('/reset-password');
  if (!onResetPath) return false;
  return (
    tokenSource.includes('access_token') ||
    tokenSource.includes('refresh_token') ||
    /[?&#]code=/.test(tokenSource)
  );
}

function readRecoveryLinkErrorFromLocation(): RecoveryLinkError | null {
  if (!isWeb) return null;
  const params = parseLocationAuthParams();
  const error = params.get('error');
  if (!error) return null;
  return {
    code: params.get('error_code'),
    description: params.get('error_description'),
  };
}

export const passwordRecoveryFromInitialUrl = readPasswordRecoveryFromLocation();
const recoveryLinkErrorFromInitialUrl = readRecoveryLinkErrorFromLocation();

export function getCurrentRecoveryLinkError(): RecoveryLinkError | null {
  return recoveryLinkErrorFromInitialUrl ?? readRecoveryLinkErrorFromLocation();
}
