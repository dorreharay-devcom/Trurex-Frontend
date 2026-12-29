import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { onlineManager, QueryClient } from '@tanstack/react-query';
import { StorageService } from '~/shared/lib/storage/kv';

export function retryWhileOnline(failureCount: number): boolean {
  return onlineManager.isOnline() && failureCount < 2;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 45_000,
      gcTime: 24 * 60 * 60_000,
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
