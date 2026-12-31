import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Theme } from '~/shared/theme/Theme';
import { ChevronUp } from '~/shared/ui/icons';

type ScrollTopButtonProps = {
  visible: boolean;
  onPress: () => void;
};

const ScrollTopButton = ({ visible, onPress }: ScrollTopButtonProps) => {
  if (!visible) return null;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel="Scroll to top"
      className="absolute bottom-[102px] h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/55"
      style={{ right: 24 }}
    >
      <ChevronUp size={26} color={Theme.colors.foreground} />
    </TouchableOpacity>
  );
};

export default ScrollTopButton;
