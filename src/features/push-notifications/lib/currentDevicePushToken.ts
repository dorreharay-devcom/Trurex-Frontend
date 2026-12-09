import {
  registerPushToken,
  unregisterPushToken,
} from '~/features/push-notifications/api/pushTokensApi';
import {
  readExpoPushTokenIfGranted,
  requestExpoPushToken,
} from '~/features/push-notifications/lib/pushToken';
import {
  forgetPushToken,
  readRememberedPushToken,
  rememberPushToken,
} from '~/features/push-notifications/lib/rememberedPushToken';
import { track, AnalyticsEvent } from '~/shared/lib/analytics/track';
import { isAndroid, isWeb } from '~/shared/lib/ui/platform';

const platform = isAndroid ? 'android' : 'ios';

export async function registerDevicePushToken(token: string): Promise<void> {
  await registerPushToken(token, platform);
  await rememberPushToken(token);
  track(AnalyticsEvent.PushTokenRegistered, { platform });
}

export async function registerCurrentDevicePushToken(): Promise<void> {
  if (isWeb) return;
  const token = await requestExpoPushToken().catch(() => null);
  if (!token) return;
  await registerDevicePushToken(token).catch(() => undefined);
}

export async function unregisterCurrentDevicePushToken(): Promise<void> {
  const token =
    (await readRememberedPushToken()) ?? (await readExpoPushTokenIfGranted().catch(() => null));
  if (!token) return;
  await unregisterPushToken(token).catch(() => {});
  await forgetPushToken();
}
