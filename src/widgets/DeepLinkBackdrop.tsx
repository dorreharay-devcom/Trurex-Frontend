import React, { type ComponentProps, type ReactElement } from 'react';
import { View } from 'react-native';
import DeepLinkShell from '~/widgets/DeepLinkShell';
import { useHasScreenBehind } from '~/shared/hooks/useHasScreenBehind';

type Props = Omit<ComponentProps<typeof DeepLinkShell>, 'children'> & {
  fallback?: ReactElement | null;
};

function DeepLinkBackdrop({ fallback = null, ...shellProps }: Props) {
  const hasScreenBehind = useHasScreenBehind();

  if (hasScreenBehind && fallback === null) return null;

  return <DeepLinkShell {...shellProps}>{fallback ?? <View className="flex-1" />}</DeepLinkShell>;
}

export default DeepLinkBackdrop;
