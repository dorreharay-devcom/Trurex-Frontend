import React from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ONBOARDING_TRANSITION_MS,
  PROGRESS_SEGMENT_HEIGHT,
  PROGRESS_SEGMENT_STYLE,
} from '~/features/onboarding/config/layout';
import { progressSegmentState } from '~/features/onboarding/lib/progress';

type Props = {
  activeIndex: number;
  total: number;
};

const OnboardingProgress = ({ activeIndex, total }: Props) => (
  <View
    className="flex-row gap-1.5"
    accessible
    accessibilityRole="progressbar"
    accessibilityLabel={`Step ${activeIndex + 1} of ${total}`}
    accessibilityValue={{ min: 1, max: total, now: activeIndex + 1 }}
  >
    {Array.from({ length: total }, (_, position) => (
      <Animated.View
        key={position}
        style={[
          PROGRESS_SEGMENT_STYLE[progressSegmentState(position, activeIndex)],
          {
            height: PROGRESS_SEGMENT_HEIGHT,
            borderRadius: PROGRESS_SEGMENT_HEIGHT / 2,
            transitionProperty: ['width', 'backgroundColor'],
            transitionDuration: ONBOARDING_TRANSITION_MS,
            transitionTimingFunction: 'ease-in-out',
          },
        ]}
      />
    ))}
  </View>
);

export default OnboardingProgress;
