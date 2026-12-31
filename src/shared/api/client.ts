import { AppState } from 'react-native';
import { createClient } from '@supabase/supabase-js';
import { AuthStorage } from '~/shared/lib/storage/authStorage';
import { isFatalAuthSessionErrorCode } from '~/shared/lib/errors/authSession';
import {
  terminateSessionForUnauthorizedRequest,
  throwRpcIfFailed,
} from '~/shared/lib/errors/restriction';
import { isString, unknownErrorCode } from '~/shared/lib/data/guards';
import { isActingAsBusiness, withActingProfileHeader } from '~/shared/api/actingProfile';
import { fetchWithTimeout } from '~/shared/api/fetchWithTimeout';
import { isWeb } from '~/shared/lib/ui/platform';
import { REX_VIDEOS_BUCKET } from '~/shared/config/app';
import '~/shared/api/urlPolyfill';
import '~/features/auth/lib/passwordRecoverySnapshot';

const BACKEND_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const BACKEND_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  '';

const AUTH_API_TIMEOUT_MS = 4000;
const VIDEO_UPLOAD_TIMEOUT_MS = 10 * 60_000;
const VIDEO_UPLOAD_PATH = `/storage/v1/object/${REX_VIDEOS_BUCKET}/`;

function requestTimeoutMs(url: string): number | undefined {
  if (url.includes('/auth/v1/')) return AUTH_API_TIMEOUT_MS;
  if (url.includes(VIDEO_UPLOAD_PATH)) return VIDEO_UPLOAD_TIMEOUT_MS;
  return undefined;
}

function requestUrl(input: RequestInfo | URL): string {
  if (isString(input)) return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

const supabaseFetch: typeof fetch = async (input, init) => {
  const url = requestUrl(input);
  const response = await fetchWithTimeout(
    input,
    withActingProfileHeader(url, init, isActingAsBusiness()),
    requestTimeoutMs(url),
  );
  if (response.status === 401) {
    terminateSessionForUnauthorizedRequest();
  }
  return response;
};

const client = createClient(BACKEND_URL, BACKEND_KEY, {
  auth: {
    storage: AuthStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: isWeb,
  },
  global: {
    fetch: supabaseFetch,
  },
});

export const Auth = client.auth;
export const Backend = client;

const AUTO_REFRESH_ACTIVE_DEBOUNCE_MS = 500;

let autoRefreshSetup = false;

export function setupAuthAutoRefresh(): void {
  if (isWeb || autoRefreshSetup) return;
  autoRefreshSetup = true;
  let activeTimer: ReturnType<typeof setTimeout> | undefined;
  AppState.addEventListener('change', (state) => {
    clearTimeout(activeTimer);
    activeTimer = undefined;
    if (state !== 'active') {
      Auth.stopAutoRefresh();
      return;
    }
    activeTimer = setTimeout(() => {
      activeTimer = undefined;
      Auth.startAutoRefresh();
    }, AUTO_REFRESH_ACTIVE_DEBOUNCE_MS);
  });
}

export function unwrap<T>(response: { data: unknown; error: unknown }): T {
  if (isFatalAuthSessionErrorCode(unknownErrorCode(response.error))) {
    Auth.signOut({ scope: 'local' }).catch(() => {});
  }
  throwRpcIfFailed(response);
  return response.data as T;
}
