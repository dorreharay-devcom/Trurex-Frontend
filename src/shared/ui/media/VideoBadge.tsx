import React from 'react';
import { View } from 'react-native';
import { Play } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  size?: number;
};

export function VideoBadge({ size = 28 }: Props) {
  const iconSize = Math.round(size * 0.45);

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className="absolute inset-0 items-center justify-center"
    >
      <View
        className="items-center justify-center rounded-full bg-black/55"
        style={{ width: size, height: size }}
      >
        <View style={{ marginLeft: Math.round(iconSize * 0.15) }}>
          <Play size={iconSize} color={Theme.colors.white} fill={Theme.colors.white} />
        </View>
      </View>
    </View>
  );
}
