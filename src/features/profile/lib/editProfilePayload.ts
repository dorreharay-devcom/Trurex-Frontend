import { normalizeHandleForSave, normalizeHandleInput } from '~/features/profile/lib/handle';
import type {
  CurrentlyData,
  ProfileUserRow,
  UpdateProfileInput,
} from '~/features/profile/types/profile';

export type EditProfileFields = {
  displayName: string;
  handle: string;
  bio: string;
  location: string;
  currently: CurrentlyData;
};

export function editProfileFieldsFrom(row: ProfileUserRow): EditProfileFields {
  return {
    displayName: row.display_name ?? '',
    handle: normalizeHandleInput(row.handle),
    bio: row.bio ?? '',
    location: row.location ?? '',
    currently: {
      binging: row.currently_binging ?? '',
      listening: row.currently_listening_to ?? '',
      reading: row.currently_reading ?? '',
    },
  };
}

export function toUpdateProfileInput(fields: EditProfileFields): UpdateProfileInput {
  return {
    display_name: fields.displayName,
    handle: normalizeHandleForSave(fields.handle),
    bio: fields.bio,
    location: fields.location,
    currently_binging: fields.currently.binging,
    currently_listening_to: fields.currently.listening,
    currently_reading: fields.currently.reading,
  };
}
