import Constants from 'expo-constants';
import * as Clipboard from 'expo-clipboard';
import { Share, type ShareContent } from 'react-native';
import { TRUREX_DEV_WEB_ORIGIN, TRUREX_WEB_ORIGIN } from '~/shared/config/app';
import { isIos, isWeb } from '~/shared/lib/ui/platform';
import { toastError, toastSuccess } from '~/shared/lib/appToast';

const isProductionApp = Constants.expoConfig?.extra?.appEnv === 'production';

function resolveShareOrigin(): string {
  if (isWeb) return window.location.origin;
  return isProductionApp ? TRUREX_WEB_ORIGIN : TRUREX_DEV_WEB_ORIGIN;
}

export function buildShareUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${resolveShareOrigin()}${normalized}`;
}

type MobileShareLinkParams = {
  title: string;
  message: string;
  url?: string;
};

function buildMobileShareContent({ title, message, url }: MobileShareLinkParams): ShareContent {
  if (isIos && url) {
    return { title, message, url };
  }

  return {
    title,
    message: url ? `${message}\n${url}` : message,
  };
}

export async function shareMobileLink(params: MobileShareLinkParams): Promise<void> {
  await Share.share(
    buildMobileShareContent(params),
    isIos ? { subject: params.title } : { dialogTitle: params.title },
  );
}

export type ShareLinkContent = {
  title: string;
  message: string;
  mobileMessage: string;
  url: string;
};

export async function copyLink(text: string): Promise<void> {
  if (!text) return;
  await Clipboard.setStringAsync(text);
  toastSuccess('Link copied!');
}

export async function shareOrCopyLink({
  title,
  message,
  mobileMessage,
  url,
}: ShareLinkContent): Promise<void> {
  try {
    await (isWeb
      ? copyLink(url || message)
      : shareMobileLink({ title, message: mobileMessage, url }));
  } catch {
    toastError('Could not share', 'Try again.');
  }
}
