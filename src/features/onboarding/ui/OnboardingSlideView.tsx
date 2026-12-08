import React from 'react';
import { Text, View } from 'react-native';
import { Image, type ImageRef, type ImageSource } from 'expo-image';
import Animated, { FadeIn } from 'react-native-reanimated';
import {
  ONBOARDING_ILLUSTRATION_ASPECT_RATIO,
  ONBOARDING_TRANSITION_MS,
} from '~/features/onboarding/config/layout';
import type { OnboardingSlide } from '~/features/onboarding/types/onboardingSlide';

type Props = {
  slide: OnboardingSlide;
  illustration: ImageRef | ImageSource;
};

const OnboardingSlideView = ({ slide, illustration }: Props) => (
  <Animated.View key={slide.key} entering={FadeIn.duration(ONBOARDING_TRANSITION_MS)}>
    <Image
      source={illustration}
      style={{ width: '100%', aspectRatio: ONBOARDING_ILLUSTRATION_ASPECT_RATIO }}
      contentFit="contain"
    />
    <View style={{ paddingHorizontal: 20 }}>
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
    </View>
  </Animated.View>
);

export default OnboardingSlideView;
