import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { buttonA11y } from '~/shared/lib/a11y';
import { cn } from '~/shared/lib/ui/styles';
import PillSkeletonRow from '~/features/discover/ui/feed/PillSkeletonRow';
import type { Category } from '~/features/discover/types';

type ChipProps = {
  label: string;
  emoji?: string;
  active: boolean;
  onPress: () => void;
};

function CategoryChip({ label, emoji, active, onPress }: ChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className={cn(
        'min-h-9 flex-row items-center gap-1.5 rounded-full border px-3.5',
        active ? 'border-primary bg-primary' : 'border-border bg-card',
      )}
      {...buttonA11y(label, { selected: active })}
    >
      {emoji ? (
        <Text style={{ fontSize: 14 }} accessible={false}>
          {emoji}
        </Text>
      ) : null}
      <Text
        numberOfLines={1}
        className={cn(
          'text-[13px] font-medium',
          active ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

type Props = {
  cats: Category[];
  pending: boolean;
  activeCategory: readonly string[];
  onSelectCategory: (code: string) => void;
  onClear: () => void;
};

const CategoryChipsRow = ({ cats, pending, activeCategory, onSelectCategory, onClear }: Props) => {
  if (pending && cats.length === 0) {
    return (
      <View className="h-9 overflow-hidden px-4">
        <PillSkeletonRow count={5} />
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-2 px-4"
    >
      <CategoryChip label="All" active={activeCategory.length === 0} onPress={onClear} />
      {cats.map((cat) => (
        <CategoryChip
          key={cat.id}
          label={cat.label}
          emoji={cat.emoji}
          active={activeCategory.includes(cat.code)}
          onPress={() => onSelectCategory(cat.code)}
        />
      ))}
    </ScrollView>
  );
};

export default CategoryChipsRow;
