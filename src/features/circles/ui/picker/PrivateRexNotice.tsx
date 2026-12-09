import React from 'react';
import { Text, View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

function PrivateRexNotice() {
  return (
    <View className="items-center gap-3 rounded-2xl bg-accent px-6 py-8">
      <View className="h-14 w-14 items-center justify-center rounded-full bg-card">
        <Lock size={24} color={Theme.colors.accentForeground} />
      </View>
      <View className="items-center gap-1">
        <Text className="text-base font-semibold text-foreground">Only you can see this Rex</Text>
        <Text className="text-center text-sm text-muted-foreground">
          It won&apos;t appear in anyone else&apos;s feed.
        </Text>
      </View>
    </View>
  );
}

export default PrivateRexNotice;
