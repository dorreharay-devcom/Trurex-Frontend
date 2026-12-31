import { skipToken, useQuery } from '@tanstack/react-query';
import { useAccountMode } from '~/features/business-account/hooks/useAccountMode';
import { ProfileApi } from '~/features/profile/api/profileApi';
import { PROFILE_QUERY_KEYS } from '~/features/profile/config/queryKeys';

export function useEditableProfile() {
  const { activeProfileId } = useAccountMode();
  return useQuery({
    queryKey: PROFILE_QUERY_KEYS.editable(activeProfileId),
    queryFn: activeProfileId ? () => ProfileApi.getCurrentUser(activeProfileId) : skipToken,
    gcTime: 0,
    meta: { persist: false },
  });
}
