import type { RefObject } from 'react';
import type { View } from 'react-native';
import { copyLink } from '~/shared/lib/share';

type Params = {
  card: RefObject<View | null>;
  link: string;
};

export function shareProfileCard({ link }: Params): Promise<void> {
  return copyLink(link);
}
