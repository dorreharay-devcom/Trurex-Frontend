import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { onlineManager, QueryClient } from '@tanstack/react-query';
import type { PersistQueryClientProviderProps } from '@tanstack/react-query-persist-client';
import { StorageService } from '~/shared/lib/storage/kv';

const ONE_DAY_MS = 24 * 60 * 60_000;

export function retryWhileOnline(failureCount: number): boolean {
  return onlineManager.isOnline() && failureCount < 2;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 45_000,
      gcTime: ONE_DAY_MS,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      networkMode: 'offlineFirst',
      retry: retryWhileOnline,
    },
    mutations: {
      retry: 0,
      networkMode: 'online',
    },
  },
});

export const queryPersister = createAsyncStoragePersister({
  storage: StorageService,
  key: 'trurex.rq.v1',
  throttleTime: 2_000,
});

export const queryPersistOptions: PersistQueryClientProviderProps['persistOptions'] = {
  persister: queryPersister,
  maxAge: ONE_DAY_MS,
  buster: 'rex-videos',
  dehydrateOptions: {
    shouldDehydrateQuery: (query) =>
      query.state.status === 'success' && query.meta?.persist !== false,
  },
};
