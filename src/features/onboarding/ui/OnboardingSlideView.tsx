import React from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeIn } from 'react-native-reanimated';
import {
  ONBOARDING_ILLUSTRATION_ASPECT_RATIO,
  ONBOARDING_TRANSITION_MS,
} from '~/features/onboarding/config/layout';
import type { OnboardingSlide } from '~/features/onboarding/types/onboardingSlide';

type Props = {
  slide: OnboardingSlide;
};

const OnboardingSlideView = ({ slide }: Props) => (
  <View>
    <Image
      source={slide.illustration}
      style={{ width: '100%', aspectRatio: ONBOARDING_ILLUSTRATION_ASPECT_RATIO }}
      contentFit="contain"
      transition={ONBOARDING_TRANSITION_MS}
    />
    <Animated.View
      key={slide.key}
      entering={FadeIn.duration(ONBOARDING_TRANSITION_MS)}
      style={{ paddingHorizontal: 20 }}
    >
      <Text className="text-[11px] font-semibold uppercase tracking-[2px] text-accent-foreground">
        {slide.eyebrow}
      </Text>
      <Text
        accessibilityRole="header"
        className="mt-3 font-display text-[30px] font-bold leading-[33px] tracking-[-0.8px] text-foreground"
      >
        {slide.title}
      </Text>
      <Text className="mt-3 text-[14px] leading-[21px] text-muted-foreground">{slide.body}</Text>
    </Animated.View>
  </View>
);

export default OnboardingSlideView;
