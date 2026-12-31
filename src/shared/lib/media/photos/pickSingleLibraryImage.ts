import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { isWeb } from '~/shared/lib/ui/platform';
import { pickLibraryAssets, type PickedLibraryAsset } from '~/shared/lib/media/libraryPicker';

async function ensureLibraryPermission(permissionMessage: string): Promise<boolean> {
  if (isWeb) return true;

  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (perm.granted) return true;

  Alert.alert('Permission required', permissionMessage);
  return false;
}

export async function pickSingleLibraryImage(
  permissionMessage: string,
): Promise<PickedLibraryAsset | null> {
  if (!(await ensureLibraryPermission(permissionMessage))) return null;

  const {
    assets: [asset],
  } = await pickLibraryAssets(1);
  return asset ?? null;
}
