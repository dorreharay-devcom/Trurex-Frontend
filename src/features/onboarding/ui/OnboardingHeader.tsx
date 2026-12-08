import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { ONBOARDING_SKIP_LABEL } from '~/features/onboarding/config/slides';
import { ONBOARDING_WORDMARK_SIZE } from '~/features/onboarding/config/layout';
import OnboardingProgress from '~/features/onboarding/ui/OnboardingProgress';

const WORDMARK = require('@assets/truRexWordmark.png');

type Props = {
  activeIndex: number;
  total: number;
  onSkip: () => void;
};

const OnboardingHeader = ({ activeIndex, total, onSkip }: Props) => (
  <View className="px-5 pt-6">
    <View className="flex-row items-center justify-between">
      <Image
        source={WORDMARK}
        style={ONBOARDING_WORDMARK_SIZE}
        resizeMode="contain"
        accessibilityLabel="TruRex"
        accessibilityIgnoresInvertColors
      />
      <Pressable
        onPress={onSkip}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Skip onboarding"
        className="active:opacity-60"
      >
        <Text className="text-base font-semibold text-muted-foreground">
          {ONBOARDING_SKIP_LABEL}
        </Text>
      </Pressable>
    </View>
    <View className="mt-6">
      <OnboardingProgress activeIndex={activeIndex} total={total} />
    </View>
  </View>
);

export default OnboardingHeader;
