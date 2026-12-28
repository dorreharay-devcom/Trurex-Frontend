import { useEffect } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { cssInterop } from 'nativewind';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { cn } from '~/shared/lib/ui/styles';

cssInterop(Animated.View, { className: 'style' });

const PULSE_LOW_OPACITY = 0.45;
const PULSE_HALF_CYCLE_MS = 900;

type Props = {
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export const Skeleton = ({ className, style }: Props) => {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion) return;
    opacity.value = withRepeat(
      withTiming(PULSE_LOW_OPACITY, {
        duration: PULSE_HALF_CYCLE_MS,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
    return () => cancelAnimation(opacity);
  }, [opacity, reduceMotion]);

  const pulseStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      className={cn('rounded-md bg-muted/30', className)}
      style={[style, pulseStyle]}
    />
  );
};
