import { Platform } from 'react-native';
import * as Updates from 'expo-updates';

const keepRunningCurrentBundle = () => undefined;

async function installAvailableUpdate(): Promise<void> {
  const result = await Updates.checkForUpdateAsync();
  if (!result.isAvailable) return;
  await Updates.fetchUpdateAsync();
  await Updates.reloadAsync();
}

export async function checkForOtaUpdate(): Promise<void> {
  if (__DEV__ || Platform.OS === 'web' || !Updates.isEnabled) return;
  await installAvailableUpdate().catch(keepRunningCurrentBundle);
}
