import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OfflineMutationBlockedError } from '~/shared/lib/network/assertOnline';
import {
  didAccountFrozenMutationToast,
  isAccountSuspendedRpcError,
  isAccountSuspendedStatus,
  isPermissionDeniedRpcError,
  isUnauthorizedRequestError,
  mutationErrorToast,
  reactToRpcFailure,
  registerAccountSuspendedHandler,
  registerBusinessProfileMissingHandler,
  registerUnauthorizedRequestHandler,
  terminateSessionForSuspendedAccount,
  terminateSessionForUnauthorizedRequest,
  terminateSessionIfAccountSuspended,
  terminateSessionIfUnauthorizedRequest,
  throwRpcIfFailed,
} from '~/shared/lib/errors/restriction';

const toastError = vi.fn();
let online = true;

vi.mock('@tanstack/react-query', () => ({
  onlineManager: {
    isOnline: () => online,
  },
}));

vi.mock('~/shared/lib/appToast', () => ({
  toastError: (...args: unknown[]) => toastError(...args),
}));

const SUSPENDED = { code: 'CSUS1', message: 'suspended' };
const UNAUTHORIZED = { status: 401, message: 'Unauthorized' };
const FROZEN_MESSAGE = 'Account frozen by moderators';

function deferred() {
  let resolve!: () => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function settle() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function errorWith(fields: Record<string, unknown>) {
  return Object.assign(new Error(String(fields.message ?? 'failed')), fields);
}

beforeEach(() => {
  toastError.mockClear();
  online = true;
});

describe('isAccountSuspendedStatus', () => {
  it('matches only the suspended status', () => {
    expect(isAccountSuspendedStatus('suspended')).toBe(true);
    expect(isAccountSuspendedStatus('active')).toBe(false);
    expect(isAccountSuspendedStatus(undefined)).toBe(false);
  });
});

describe('isAccountSuspendedRpcError', () => {
  it('matches the suspension code on objects and errors', () => {
    expect(isAccountSuspendedRpcError(SUSPENDED)).toBe(true);
    expect(isAccountSuspendedRpcError(errorWith({ code: 'CSUS1' }))).toBe(true);
    expect(isAccountSuspendedRpcError({ code: 'CFRZ1' })).toBe(false);
    expect(isAccountSuspendedRpcError({ code: 1 })).toBe(false);
    expect(isAccountSuspendedRpcError(new Error('CSUS1'))).toBe(false);
    expect(isAccountSuspendedRpcError('CSUS1')).toBe(false);
    expect(isAccountSuspendedRpcError(null)).toBe(false);
  });
});

describe('isUnauthorizedRequestError', () => {
  it('matches a 401 status in any shape', () => {
    expect(isUnauthorizedRequestError({ status: 401 })).toBe(true);
    expect(isUnauthorizedRequestError({ status: '401' })).toBe(true);
    expect(isUnauthorizedRequestError({ statusCode: 401 })).toBe(true);
    expect(isUnauthorizedRequestError({ statusCode: '401' })).toBe(true);
    expect(isUnauthorizedRequestError(errorWith({ status: 401 }))).toBe(true);
  });

  it('matches the authentication required rpc error', () => {
    expect(isUnauthorizedRequestError({ code: '42501', message: 'Authentication required' })).toBe(
      true,
    );
    expect(
      isUnauthorizedRequestError(errorWith({ code: '42501', message: 'authentication required' })),
    ).toBe(true);
  });

  it('ignores other failures', () => {
    expect(isUnauthorizedRequestError({ status: 403 })).toBe(false);
    expect(isUnauthorizedRequestError({ code: '42501', message: 'permission denied' })).toBe(false);
    expect(isUnauthorizedRequestError({ code: '42501' })).toBe(false);
    expect(isUnauthorizedRequestError({ code: '42501', message: 401 })).toBe(false);
    expect(isUnauthorizedRequestError('401')).toBe(false);
    expect(isUnauthorizedRequestError(undefined)).toBe(false);
  });
});

describe('isPermissionDeniedRpcError', () => {
  it('matches a caller that is signed in but not allowed', () => {
    expect(isPermissionDeniedRpcError({ code: '42501', message: 'permission denied' })).toBe(true);
    expect(isPermissionDeniedRpcError(errorWith({ code: '42501' }))).toBe(true);
  });

  it('leaves signed-out and other failures alone', () => {
    expect(isPermissionDeniedRpcError({ code: '42501', message: 'Authentication required' })).toBe(
      false,
    );
    expect(isPermissionDeniedRpcError({ code: '42501', status: 401 })).toBe(false);
    expect(isPermissionDeniedRpcError({ code: 'P0001' })).toBe(false);
    expect(isPermissionDeniedRpcError(undefined)).toBe(false);
  });
});

describe('suspended account sign out', () => {
  it('toasts and signs out once while a sign out is in flight', async () => {
    const signOut = deferred();
    const handler = vi.fn(() => signOut.promise);
    const unregister = registerAccountSuspendedHandler(handler);

    expect(terminateSessionIfAccountSuspended(SUSPENDED)).toBe(true);
    expect(terminateSessionIfAccountSuspended(SUSPENDED)).toBe(true);
    terminateSessionForSuspendedAccount();
    expect(handler).toHaveBeenCalledTimes(1);
    expect(toastError.mock.calls).toEqual([['Account is suspended']]);

    signOut.resolve();
    await settle();
    terminateSessionForSuspendedAccount();
    await settle();
    expect(handler).toHaveBeenCalledTimes(2);
    unregister();
  });

  it('ignores errors that are not a suspension', () => {
    const handler = vi.fn();
    const unregister = registerAccountSuspendedHandler(handler);
    expect(terminateSessionIfAccountSuspended({ code: 'CFRZ1' })).toBe(false);
    expect(handler).not.toHaveBeenCalled();
    expect(toastError).not.toHaveBeenCalled();
    unregister();
  });

  it('allows another attempt after the sign out fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const failure = new Error('network');
    const handler = vi.fn().mockRejectedValueOnce(failure).mockResolvedValueOnce(undefined);
    const unregister = registerAccountSuspendedHandler(handler);

    terminateSessionForSuspendedAccount();
    await settle();
    expect(warn).toHaveBeenCalledWith('[Auth] suspended account sign out failed', failure);

    terminateSessionForSuspendedAccount();
    await settle();
    expect(handler).toHaveBeenCalledTimes(2);
    unregister();
    warn.mockRestore();
  });

  it('stops calling a handler once it is unregistered', async () => {
    const handler = vi.fn();
    registerAccountSuspendedHandler(handler)();
    terminateSessionForSuspendedAccount();
    await settle();
    expect(handler).not.toHaveBeenCalled();
    expect(toastError).toHaveBeenCalledWith('Account is suspended');
  });

  it('keeps a newer handler when an older one unregisters', async () => {
    const older = vi.fn();
    const newer = vi.fn();
    const unregisterOlder = registerAccountSuspendedHandler(older);
    const unregisterNewer = registerAccountSuspendedHandler(newer);
    unregisterOlder();
    terminateSessionForSuspendedAccount();
    await settle();
    expect(older).not.toHaveBeenCalled();
    expect(newer).toHaveBeenCalledTimes(1);
    unregisterNewer();
  });
});

describe('unauthorized request sign out', () => {
  it('signs out once while a sign out is in flight, without a toast', async () => {
    const signOut = deferred();
    const handler = vi.fn(() => signOut.promise);
    const unregister = registerUnauthorizedRequestHandler(handler);

    expect(terminateSessionIfUnauthorizedRequest(UNAUTHORIZED)).toBe(true);
    expect(terminateSessionIfUnauthorizedRequest(UNAUTHORIZED)).toBe(true);
    terminateSessionForUnauthorizedRequest();
    expect(handler).toHaveBeenCalledTimes(1);
    expect(toastError).not.toHaveBeenCalled();

    signOut.resolve();
    await settle();
    terminateSessionForUnauthorizedRequest();
    await settle();
    expect(handler).toHaveBeenCalledTimes(2);
    unregister();
  });

  it('ignores errors that are not unauthorized', () => {
    const handler = vi.fn();
    const unregister = registerUnauthorizedRequestHandler(handler);
    expect(terminateSessionIfUnauthorizedRequest({ status: 500 })).toBe(false);
    expect(handler).not.toHaveBeenCalled();
    unregister();
  });

  it('allows another attempt after the sign out fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const signOut = deferred();
    const handler = vi.fn(() => signOut.promise);
    const unregister = registerUnauthorizedRequestHandler(handler);

    terminateSessionForUnauthorizedRequest();
    signOut.reject('expired');
    await settle();
    expect(warn).toHaveBeenCalledWith('[Auth] unauthorized request sign out failed', 'expired');

    handler.mockImplementation(async () => undefined);
    terminateSessionForUnauthorizedRequest();
    await settle();
    expect(handler).toHaveBeenCalledTimes(2);
    unregister();
    warn.mockRestore();
  });

  it('stops calling a handler once it is unregistered and keeps a newer one', async () => {
    const older = vi.fn();
    const newer = vi.fn();
    const unregisterOlder = registerUnauthorizedRequestHandler(older);
    const unregisterNewer = registerUnauthorizedRequestHandler(newer);
    unregisterOlder();
    terminateSessionForUnauthorizedRequest();
    await settle();
    expect(older).not.toHaveBeenCalled();
    expect(newer).toHaveBeenCalledTimes(1);

    unregisterNewer();
    terminateSessionForUnauthorizedRequest();
    await settle();
    expect(newer).toHaveBeenCalledTimes(1);
  });

  it('allows another attempt after the handler throws synchronously', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const failure = new Error('storage unavailable');
    const handler = vi
      .fn()
      .mockImplementationOnce(() => {
        throw failure;
      })
      .mockResolvedValueOnce(undefined);
    const unregister = registerUnauthorizedRequestHandler(handler);

    expect(() => terminateSessionForUnauthorizedRequest()).not.toThrow();
    await settle();
    expect(warn).toHaveBeenCalledWith('[Auth] unauthorized request sign out failed', failure);

    terminateSessionForUnauthorizedRequest();
    await settle();
    expect(handler).toHaveBeenCalledTimes(2);
    unregister();
    warn.mockRestore();
  });
});

describe('business profile missing reset', () => {
  it('calls the handler only for the missing business profile code', () => {
    const handler = vi.fn();
    const unregister = registerBusinessProfileMissingHandler(handler);
    reactToRpcFailure({ code: 'P0001' });
    expect(handler).not.toHaveBeenCalled();
    reactToRpcFailure({ code: 'BIZ04' });
    expect(handler).toHaveBeenCalledTimes(1);

    unregister();
    reactToRpcFailure({ code: 'BIZ04' });
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('keeps a newer handler when an older one unregisters', () => {
    const older = vi.fn();
    const newer = vi.fn();
    const unregisterOlder = registerBusinessProfileMissingHandler(older);
    const unregisterNewer = registerBusinessProfileMissingHandler(newer);
    unregisterOlder();
    reactToRpcFailure({ code: 'BIZ04' });
    expect(older).not.toHaveBeenCalled();
    expect(newer).toHaveBeenCalledTimes(1);
    unregisterNewer();
  });
});

describe('frozen account mutation toast', () => {
  it('toasts the server message and remembers the error without touching it', () => {
    const error = { code: 'CFRZ1', message: ` ${FROZEN_MESSAGE} ` };
    expect(didAccountFrozenMutationToast(error)).toBe(false);
    reactToRpcFailure(error);
    expect(toastError).toHaveBeenCalledWith(FROZEN_MESSAGE);
    expect(didAccountFrozenMutationToast(error)).toBe(true);
    expect(Object.getOwnPropertyNames(error)).toEqual(['code', 'message']);
  });

  it('remembers errors that cannot be modified', () => {
    const error = Object.freeze({ code: 'CFRZ1', message: FROZEN_MESSAGE });
    expect(() => reactToRpcFailure(error)).not.toThrow();
    expect(didAccountFrozenMutationToast(error)).toBe(true);
  });

  it('falls back to a default message', () => {
    reactToRpcFailure({ code: 'CFRZ1', message: '  ' });
    expect(toastError).toHaveBeenCalledWith('Account is frozen');
  });

  it('ignores other errors', () => {
    const error = { code: 'P0001', message: 'duplicate key' };
    reactToRpcFailure(error);
    expect(toastError).not.toHaveBeenCalled();
    expect(didAccountFrozenMutationToast(error)).toBe(false);
  });

  it('reports no toast for values that cannot carry the mark', () => {
    expect(didAccountFrozenMutationToast(null)).toBe(false);
    expect(didAccountFrozenMutationToast('CFRZ1')).toBe(false);
    expect(didAccountFrozenMutationToast(undefined)).toBe(false);
  });
});

describe('throwRpcIfFailed', () => {
  it('passes a successful result through', () => {
    expect(() => throwRpcIfFailed({ data: 1, error: null })).not.toThrow();
  });

  it('throws the rpc error after toasting a frozen account', () => {
    const error = { code: 'CFRZ1', message: FROZEN_MESSAGE };
    expect(() => throwRpcIfFailed({ data: null, error })).toThrow(expect.objectContaining(error));
    expect(toastError).toHaveBeenCalledWith(FROZEN_MESSAGE);
    expect(didAccountFrozenMutationToast(error)).toBe(true);
  });

  it('signs out on suspended and unauthorized errors', async () => {
    const onSuspended = vi.fn();
    const onUnauthorized = vi.fn();
    const unregisterSuspended = registerAccountSuspendedHandler(onSuspended);
    const unregisterUnauthorized = registerUnauthorizedRequestHandler(onUnauthorized);

    expect(() => throwRpcIfFailed({ data: null, error: SUSPENDED })).toThrow();
    expect(() => throwRpcIfFailed({ data: null, error: UNAUTHORIZED })).toThrow();
    await settle();
    expect(onSuspended).toHaveBeenCalledTimes(1);
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect(toastError.mock.calls).toEqual([['Account is suspended']]);
    unregisterSuspended();
    unregisterUnauthorized();
  });

  it('resets the business profile when it is missing', () => {
    const handler = vi.fn();
    const unregister = registerBusinessProfileMissingHandler(handler);
    expect(() => throwRpcIfFailed({ data: null, error: { code: 'BIZ04' } })).toThrow();
    expect(handler).toHaveBeenCalledTimes(1);
    unregister();
  });
});

describe('mutationErrorToast', () => {
  const onError = mutationErrorToast('Could not save');

  it('stays quiet when the mutation was blocked offline', () => {
    onError(new OfflineMutationBlockedError());
    onError({ offlineBlocked: true });
    expect(toastError).not.toHaveBeenCalled();
  });

  it('stays quiet when the frozen account toast already showed', () => {
    const error = { code: 'CFRZ1', message: FROZEN_MESSAGE };
    reactToRpcFailure(error);
    toastError.mockClear();
    onError(error);
    expect(toastError).not.toHaveBeenCalled();
  });

  it('tells the user they are offline', () => {
    online = false;
    onError(new Error('fetch failed'));
    expect(toastError).toHaveBeenCalledWith(
      'You are offline',
      'Reconnect to complete this action.',
    );
  });

  it('shows the title with a user-facing message', () => {
    onError(new Error('Name is taken'));
    onError({});
    onError({ code: 'TIMEOUT' });
    onError({ status: 429 });
    expect(toastError.mock.calls).toEqual([
      ['Could not save', 'Name is taken'],
      ['Could not save', 'Try again.'],
      ['Could not save', 'Request timed out. Check your connection and try again.'],
      ['Could not save', 'Too many requests. Please try again later.'],
    ]);
  });
});
