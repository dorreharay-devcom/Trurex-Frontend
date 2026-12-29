import { View, type StyleProp, type ViewStyle } from 'react-native';
import { cssInterop } from 'nativewind';
import Animated, { css, useReducedMotion } from 'react-native-reanimated';
import { cn } from '~/shared/lib/ui/styles';

const PulseView = Animated.createAnimatedComponent(View);

cssInterop(PulseView, { className: 'style' });

const PULSE_LOW_OPACITY = 0.45;

const styles = css.create({
  pulse: {
    animationName: { from: { opacity: 1 }, to: { opacity: PULSE_LOW_OPACITY } },
    animationDuration: '900ms',
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});

type Props = {
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export const Skeleton = ({ className, style }: Props) => {
  const reduceMotion = useReducedMotion();

  return (
    <PulseView
      className={cn('rounded-md bg-muted/30', className)}
      style={[style, !reduceMotion && styles.pulse]}
    />
  );
};
