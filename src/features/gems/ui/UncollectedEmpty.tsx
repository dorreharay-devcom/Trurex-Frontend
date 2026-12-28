import React from 'react';
import { Text, View } from 'react-native';
import { PackageOpen } from 'lucide-react-native';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import { Theme } from '~/shared/theme/Theme';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type Props = {
  loading: boolean;
  isError?: boolean;
  onRetry?: () => void;
};

function UncollectedEmpty({ loading, isError, onRetry }: Props) {
  if (loading) {
    return (
      <View className="gap-3 px-4">
        {[1, 2].map((i) => (
          <Skeleton key={i} className="h-16 rounded-xl bg-border/40" />
        ))}
      </View>
    );
  }

  if (isError) {
    return <QueryErrorState title="Couldn't load saved rex" onRetry={onRetry} />;
  }

  return (
    <View className="items-center py-10 gap-2">
      <PackageOpen size={28} color={Theme.colors.muted} />
      <Text className="text-sm text-muted-foreground">
        All your Rex are in collections. Nice work.
      </Text>
    </View>
  );
}

export default UncollectedEmpty;
