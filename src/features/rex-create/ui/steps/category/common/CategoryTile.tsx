import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { CategoryPickerTile } from '~/features/rex-create/lib/categories';
import type { CategoryGridConfig } from '~/features/rex-create/lib/categories';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';

export const CATEGORY_TILE_HEIGHT = 100;
const LABEL_LINES = 3;

export type CategoryTileProps = {
  grid: CategoryGridConfig;
  cat: CategoryPickerTile;
  selected: boolean;
  primaryAutoSuggested: boolean;
  onSelect: () => void;
  preventStretch?: boolean;
  resolvedColumnWidth?: number;
};

function CategoryTile({
  grid,
  cat,
  selected,
  primaryAutoSuggested: _primaryAutoSuggested,
  onSelect,
  preventStretch = false,
  resolvedColumnWidth,
}: CategoryTileProps) {
  const fixedWidth = preventStretch ? (resolvedColumnWidth ?? grid.tileWidth) : undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={cat.label}
      onPress={onSelect}
      android_ripple={{ color: `${Theme.colors.primary}26` }}
      className={cn(
        'min-w-0 flex-col items-center justify-center rounded-xl border px-1.5 py-2.5 active:scale-[0.95] active:opacity-90',
        preventStretch ? 'flex-shrink-0' : 'flex-1',
        selected ? 'border-accent-foreground bg-accent' : 'border-border bg-card',
      )}
      style={{
        height: CATEGORY_TILE_HEIGHT,
        ...(fixedWidth != null ? { width: fixedWidth, alignSelf: 'stretch' } : null),
      }}
    >
      <View className="w-full items-center gap-1">
        <View className="h-7 items-center justify-center">
          <Text className="text-center text-2xl" style={isWeb ? undefined : { lineHeight: 30 }}>
            {cat.emoji}
          </Text>
        </View>
        <Text
          className={cn(
            'w-full text-center text-xs leading-tight text-foreground',
            selected ? 'font-semibold' : 'font-medium',
          )}
          numberOfLines={LABEL_LINES}
        >
          {cat.label}
        </Text>
      </View>
    </Pressable>
  );
}

export default CategoryTile;
