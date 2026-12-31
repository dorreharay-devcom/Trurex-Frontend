import { useCallback, useState } from 'react';
import { editProfileFieldsFrom } from '~/features/profile/lib/editProfilePayload';
import { normalizeHandleInput } from '~/features/profile/lib/handle';
import type { CurrentlyData, ProfileUserRow } from '~/features/profile/types/profile';

export function useEditProfileForm(profile: ProfileUserRow) {
  const [initial] = useState(() => editProfileFieldsFrom(profile));
  const [displayName, setDisplayName] = useState(initial.displayName);
  const [handle, setHandleState] = useState(initial.handle);
  const [bio, setBio] = useState(initial.bio);
  const [location, setLocation] = useState(initial.location);
  const [currently, setCurrently] = useState<CurrentlyData>(initial.currently);
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState(profile.avatar_url);

  const setHandle = useCallback((value: string) => {
    setHandleState(normalizeHandleInput(value));
  }, []);

  const setCurrentlyField = useCallback((key: keyof CurrentlyData, value: string) => {
    setCurrently((prev) => ({ ...prev, [key]: value }));
  }, []);

  return {
    displayName,
    setDisplayName,
    handle,
    setHandle,
    bio,
    setBio,
    location,
    setLocation,
    currently,
    setCurrentlyField,
    currentAvatarUrl,
    setCurrentAvatarUrl,
  };
}
