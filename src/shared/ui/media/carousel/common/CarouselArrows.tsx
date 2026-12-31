import React from 'react';
import { View, Pressable } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { ChevronLeft, ChevronRight } from '~/shared/ui/icons';

type ArrowButtonProps = {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress: () => void;
};

function ArrowButton({ icon: Icon, accessibilityLabel, onPress }: ArrowButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      className="h-10 w-10 items-center justify-center rounded-full bg-black/50 active:bg-black/65"
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <Icon size={24} color={Theme.colors.white} />
    </Pressable>
  );
}

type Props = {
  onPrev: () => void;
  onNext: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  className?: string;
};

function CarouselArrows({ onPrev, onNext, hasPrev = true, hasNext = true, className }: Props) {
  return (
    <View
      pointerEvents="box-none"
      className={cn('absolute inset-0 z-10 flex-row items-center justify-between px-1', className)}
      accessibilityRole="none"
    >
      <View>
        {hasPrev ? (
          <ArrowButton icon={ChevronLeft} accessibilityLabel="Previous photo" onPress={onPrev} />
        ) : null}
      </View>
      <View>
        {hasNext ? (
          <ArrowButton icon={ChevronRight} accessibilityLabel="Next photo" onPress={onNext} />
        ) : null}
      </View>
    </View>
  );
}

export default CarouselArrows;
