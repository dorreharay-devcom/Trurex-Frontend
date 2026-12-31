import { useCallback, useEffect, useState } from 'react';
import { readStoredMfaPending, writeStoredMfaPending } from '~/features/auth/lib/mfa';

const MFA_CHECK_TIMEOUT_MS = 10_000;

export function useMfaSessionGate() {
  const [mfaPending, setMfaPendingState] = useState(false);
  const [mfaChecking, setMfaChecking] = useState(false);

  const setMfaPending = useCallback(async (pending: boolean) => {
    setMfaPendingState(pending);
    await writeStoredMfaPending(pending);
  }, []);

  const clearMfaGate = useCallback(() => {
    setMfaPendingState(false);
    setMfaChecking(false);
    writeStoredMfaPending(false).catch(() => {});
  }, []);

  const hydrateMfaPending = useCallback(async (hasSession: boolean) => {
    const storedMfaPending = await readStoredMfaPending();
    const pending = Boolean(hasSession && storedMfaPending);
    setMfaPendingState(pending);
    if (!hasSession && storedMfaPending) {
      writeStoredMfaPending(false).catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!mfaChecking) return;
    const timeout = setTimeout(() => setMfaChecking(false), MFA_CHECK_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [mfaChecking]);

  return {
    mfaPending,
    setMfaPending,
    mfaChecking,
    setMfaChecking,
    clearMfaGate,
    hydrateMfaPending,
  };
}
