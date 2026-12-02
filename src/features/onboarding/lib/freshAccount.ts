import type { User } from '@supabase/supabase-js';

const FRESH_ACCOUNT_WINDOW_MS = 60_000;

export function isFreshAccount(user: Pick<User, 'created_at' | 'last_sign_in_at'>): boolean {
  if (!user.last_sign_in_at) return false;
  return Date.parse(user.last_sign_in_at) - Date.parse(user.created_at) <= FRESH_ACCOUNT_WINDOW_MS;
}
