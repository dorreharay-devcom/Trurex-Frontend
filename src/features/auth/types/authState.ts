import type { Session, User } from '@supabase/supabase-js';
import type { SavedAccount } from '~/features/auth/lib/savedAccounts';

export type AuthState = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  mfaPending: boolean;
  setMfaPending: (pending: boolean) => Promise<void>;
  mfaChecking: boolean;
  setMfaChecking: (checking: boolean) => void;
  booting: boolean;
  signOut: () => Promise<void>;
  savedAccounts: SavedAccount[];
  switchAccount: (userId: string) => Promise<void>;
  addingAccount: boolean;
  startAddAccount: () => Promise<void>;
  endAddAccount: () => void;
};
