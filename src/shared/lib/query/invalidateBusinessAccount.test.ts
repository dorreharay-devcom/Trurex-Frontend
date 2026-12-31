import { describe, expect, it, vi } from 'vitest';
import { QueryClient } from '@tanstack/react-query';
import { BUSINESS_ACCOUNT_REFRESH_KEYS } from '~/shared/config/queryKeys';
import { invalidateBusinessAccount } from '~/shared/lib/query/invalidateBusinessAccount';

describe('invalidateBusinessAccount', () => {
  it('invalidates every business account query root', () => {
    const queryClient = new QueryClient();
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');

    invalidateBusinessAccount(queryClient);

    expect(invalidateQueries.mock.calls.map(([filters]) => filters)).toEqual(
      BUSINESS_ACCOUNT_REFRESH_KEYS.map((queryKey) => ({ queryKey })),
    );
  });
});
