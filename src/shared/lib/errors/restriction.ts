import { onlineManager } from '@tanstack/react-query';
import { toastError } from '~/shared/lib/appToast';
import { isPlainObject, unknownErrorCode, unknownErrorMessage } from '~/shared/lib/data/guards';
import { httpStatusOf, userFacingNetworkErrorMessage } from '~/shared/lib/errors/network';
import { isOfflineMutationBlocked } from '~/shared/lib/network/assertOnline';

const RPC_ERROR_CODE = {
  accountSuspended: 'CSUS1',
  accountFrozen: 'CFRZ1',
  insufficientPrivilege: '42501',
  businessProfileMissing: 'BIZ04',
} as const;

const ACCOUNT_SUSPENDED_STATUS = 'suspended';
const UNAUTHORIZED_HTTP_STATUS = 401;
const AUTHENTICATION_REQUIRED_HINT = 'authentication required';

const TOAST_TEXT = {
  accountSuspended: 'Account is suspended',
  accountFrozen: 'Account is frozen',
  offlineTitle: 'You are offline',
  offlineMessage: 'Reconnect to complete this action.',
  tryAgain: 'Try again.',
} as const;

type SessionTerminationHandler = () => Promise<void> | void;

type HandlerSlot<Handler> = {
  register: (handler: Handler) => () => void;
  current: () => Handler | null;
};

function createHandlerSlot<Handler>(): HandlerSlot<Handler> {
  let current: Handler | null = null;
  return {
    register: (handler) => {
      current = handler;
      return () => {
        if (current === handler) current = null;
      };
    },
    current: () => current,
  };
}

function singleFlight(task: () => Promise<void> | void, failureLabel: string): () => void {
  let running = false;
  return () => {
    if (running) return;
    running = true;
    void new Promise<void>((resolve) => resolve(task()))
      .catch((error: unknown) => console.warn(failureLabel, error))
      .finally(() => {
        running = false;
      });
  };
}

const accountSuspendedHandler = createHandlerSlot<SessionTerminationHandler>();
const unauthorizedRequestHandler = createHandlerSlot<SessionTerminationHandler>();
const businessProfileMissingHandler = createHandlerSlot<() => void>();
const frozenAccountToasts = new WeakSet<object>();

export const registerAccountSuspendedHandler = accountSuspendedHandler.register;
export const registerUnauthorizedRequestHandler = unauthorizedRequestHandler.register;
export const registerBusinessProfileMissingHandler = businessProfileMissingHandler.register;

const hasRpcCode =
  (code: string) =>
  (error: unknown): boolean =>
    unknownErrorCode(error) === code;

export const isAccountSuspendedRpcError = hasRpcCode(RPC_ERROR_CODE.accountSuspended);
const isAccountFrozenRpcError = hasRpcCode(RPC_ERROR_CODE.accountFrozen);
const isInsufficientPrivilegeRpcError = hasRpcCode(RPC_ERROR_CODE.insufficientPrivilege);
const isBusinessProfileMissingRpcError = hasRpcCode(RPC_ERROR_CODE.businessProfileMissing);

export function isAccountSuspendedStatus(status: unknown): boolean {
  return status === ACCOUNT_SUSPENDED_STATUS;
}

function asksForAuthentication(error: unknown): boolean {
  return unknownErrorMessage(error, '').toLowerCase().includes(AUTHENTICATION_REQUIRED_HINT);
}

export function isUnauthorizedRequestError(error: unknown): boolean {
  return (
    httpStatusOf(error) === UNAUTHORIZED_HTTP_STATUS ||
    (isInsufficientPrivilegeRpcError(error) && asksForAuthentication(error))
  );
}

export function isPermissionDeniedRpcError(error: unknown): boolean {
  return isInsufficientPrivilegeRpcError(error) && !isUnauthorizedRequestError(error);
}

export const terminateSessionForSuspendedAccount = singleFlight(() => {
  toastError(TOAST_TEXT.accountSuspended);
  return accountSuspendedHandler.current()?.();
}, '[Auth] suspended account sign out failed');

export const terminateSessionForUnauthorizedRequest = singleFlight(
  () => unauthorizedRequestHandler.current()?.(),
  '[Auth] unauthorized request sign out failed',
);

export function terminateSessionIfAccountSuspended(error: unknown): boolean {
  if (!isAccountSuspendedRpcError(error)) return false;
  terminateSessionForSuspendedAccount();
  return true;
}

export function terminateSessionIfUnauthorizedRequest(error: unknown): boolean {
  if (!isUnauthorizedRequestError(error)) return false;
  terminateSessionForUnauthorizedRequest();
  return true;
}

function toastIfAccountFrozen(error: unknown): void {
  if (!isPlainObject(error) || !isAccountFrozenRpcError(error)) return;
  toastError(unknownErrorMessage(error, '').trim() || TOAST_TEXT.accountFrozen);
  frozenAccountToasts.add(error);
}

function resetIfBusinessProfileMissing(error: unknown): void {
  if (isBusinessProfileMissingRpcError(error)) businessProfileMissingHandler.current()?.();
}

const RPC_FAILURE_REACTIONS: readonly ((error: unknown) => void)[] = [
  terminateSessionIfUnauthorizedRequest,
  terminateSessionIfAccountSuspended,
  toastIfAccountFrozen,
  resetIfBusinessProfileMissing,
];

export function reactToRpcFailure(error: unknown): void {
  for (const react of RPC_FAILURE_REACTIONS) react(error);
}

export function didAccountFrozenMutationToast(error: unknown): boolean {
  return isPlainObject(error) && frozenAccountToasts.has(error);
}

export function throwRpcIfFailed<T>(result: { data: T | null; error: unknown }): asserts result is {
  data: T;
  error: null;
} {
  if (!result.error) return;
  reactToRpcFailure(result.error);
  throw result.error;
}

function wasAlreadySurfaced(error: unknown): boolean {
  return isOfflineMutationBlocked(error) || didAccountFrozenMutationToast(error);
}

export function mutationErrorToast(title: string) {
  return (error: unknown) => {
    if (wasAlreadySurfaced(error)) return;
    if (!onlineManager.isOnline()) {
      toastError(TOAST_TEXT.offlineTitle, TOAST_TEXT.offlineMessage);
      return;
    }
    toastError(
      title,
      userFacingNetworkErrorMessage(error, unknownErrorMessage(error, TOAST_TEXT.tryAgain)),
    );
  };
}
