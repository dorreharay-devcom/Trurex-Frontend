import React, { useCallback } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useThankRex } from '~/features/rex-detail/hooks/useThankRex';
import ThankMessageSheet from '~/features/rex-detail/ui/common/ThankMessageSheet';
import ThankYouSuccessDialog from '~/features/rex-detail/ui/common/thank/ThankYouSuccessDialog';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  rexId: string;
  initialThanked: boolean;
};

function ThankRexButton({ rexId, initialThanked }: Props) {
  const { thanked, sheetOpen, openSheet, closeSheet, sendThank, sentMessage, closeSuccess } =
    useThankRex(rexId, initialThanked);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    if (thanked) return;
    openSheet();
  }, [thanked, openSheet]);

  const handleSelect = useCallback(
    (message: string) => {
      scale.value = withSequence(
        withTiming(1.2, { duration: 100 }),
        withSpring(1, { damping: 6, stiffness: 180 }),
      );
      void sendThank(message);
    },
    [sendThank, scale],
  );

  return (
    <>
      <Animated.View style={animatedStyle}>
        <Pressable
          onPress={handlePress}
          disabled={thanked}
          accessibilityRole="button"
          accessibilityLabel={thanked ? 'You thanked this rex' : 'Send a thank you'}
          className={cn(
            'h-9 flex-row items-center gap-1.5 rounded-full border px-3 active:opacity-90',
            thanked ? 'border-rating-star/40 bg-rating-star/15' : 'border-border bg-card',
          )}
        >
          <Text className="text-sm leading-none">👏</Text>
          <Text className="text-xs font-semibold text-foreground">
            {thanked ? 'Thanked' : 'Thank'}
          </Text>
        </Pressable>
      </Animated.View>

      <ThankMessageSheet open={sheetOpen} onClose={closeSheet} onSelect={handleSelect} />
      <ThankYouSuccessDialog
        open={sentMessage !== null}
        message={sentMessage}
        onDone={closeSuccess}
      />
    </>
  );
}

export default ThankRexButton;
