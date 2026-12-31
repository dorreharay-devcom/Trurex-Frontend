import React, { type ReactNode } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { usePullToRefresh } from '~/shared/hooks/usePullToRefresh';
import { tabScrollContentStyle } from '~/shared/lib/ui/styles';

type Props = {
  refresh: () => Promise<unknown>;
  contentContainerClassName?: string;
  children: ReactNode;
};

export function TabScrollView({ refresh, contentContainerClassName, children }: Props) {
  const pull = usePullToRefresh(refresh);

  return (
    <ScrollView
      className="w-full flex-1"
      contentContainerStyle={tabScrollContentStyle}
      contentContainerClassName={contentContainerClassName}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={pull.refreshing} onRefresh={pull.onRefresh} />}
    >
      {children}
    </ScrollView>
  );
}
