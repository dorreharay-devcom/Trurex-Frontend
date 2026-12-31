import type { RefObject } from 'react';
import type { View } from 'react-native';
import { PROFILE_SHARE_TITLE } from '~/features/profile/lib/share';
import { captureViewAsPng, shareImage } from '~/shared/lib/media/imageExport';

type Params = {
  card: RefObject<View | null>;
  link: string;
};

export async function shareProfileCard({ card }: Params): Promise<void> {
  await shareImage({ uri: await captureViewAsPng(card), title: PROFILE_SHARE_TITLE });
}
