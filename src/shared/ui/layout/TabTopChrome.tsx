import React, { type ReactNode } from 'react';
import { View } from 'react-native';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  className?: string;
  children: ReactNode;
};

export function TabTopChrome({ className, children }: Props) {
  return <View className={cn('gap-4 pb-4 pt-5', className)}>{children}</View>;
}
