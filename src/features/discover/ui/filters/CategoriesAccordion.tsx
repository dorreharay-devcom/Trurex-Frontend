import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import CategoryGrid from '~/features/discover/ui/categories/CategoryGrid';
import PinHint from '~/features/discover/ui/categories/PinHint';
import type { CategoriesState } from '~/features/discover/hooks/useCategories';

const HEADER_HIT_SLOP = { top: 10, bottom: 10 };

type Props = {
  categories: CategoriesState;
  activeCategory: readonly string[];
  onToggleCategory: (code: string) => void;
};

function CategoriesAccordion({ categories, activeCategory, onToggleCategory }: Props) {
  const [expanded, setExpanded] = useState(false);
  const Chevron = expanded ? ChevronUp : ChevronDown;
  const total = categories.allCats.length;
  const showAllLabel = total > 0 ? `Show all ${total}` : 'Show all';

  return (
    <View>
      <Pressable
        onPress={() => setExpanded((v) => !v)}
        hitSlop={HEADER_HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel="Categories"
        accessibilityState={{ expanded }}
        className="flex-row items-center justify-between active:opacity-70"
      >
        <Text className="text-sm font-display font-semibold text-foreground">Categories</Text>
        <View className="flex-row items-center gap-1">
          <Text className="text-xs text-muted-foreground">
            {expanded ? 'Show less' : showAllLabel}
          </Text>
          <Chevron size={14} color={Theme.colors.muted} />
        </View>
      </Pressable>
      {expanded ? (
        <View className="mt-3">
          <View className="-mx-1.5">
            <CategoryGrid
              cats={categories.allCats}
              activeCategory={activeCategory}
              pending={categories.categoriesPending}
              isPinned={categories.isPinned}
              isTogglingPin={categories.isTogglingPin}
              onSelectCategory={onToggleCategory}
              onTogglePin={categories.togglePin}
            />
          </View>
          {categories.pinnedCats.length === 0 && !categories.categoriesPending ? <PinHint /> : null}
        </View>
      ) : null}
    </View>
  );
}

export default CategoriesAccordion;
