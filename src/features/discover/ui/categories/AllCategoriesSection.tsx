import React, { useState } from 'react';
import { View, Text } from 'react-native';
import CategoryGrid from '~/features/discover/ui/categories/CategoryGrid';
import CategoryPillsRow from '~/features/discover/ui/categories/CategoryPillsRow';
import PinHint from '~/features/discover/ui/categories/PinHint';
import { ShowAllToggle } from '~/shared/ui/primitives/ShowAllToggle';
import type { Category } from '~/features/discover/types';

type AllCategoriesSectionProps = {
  allCats: Category[];
  remainingCats: Category[];
  hasPinned: boolean;
  activeCategory: readonly string[];
  categoriesPending: boolean;
  isPinned: (cat: Category) => boolean;
  isTogglingPin: boolean;
  onSelectCategory: (code: string) => void;
  onTogglePin: (serverId: string, pinned: boolean) => void;
};

const AllCategoriesSection = ({
  allCats,
  remainingCats,
  hasPinned,
  activeCategory,
  categoriesPending,
  isPinned,
  isTogglingPin,
  onSelectCategory,
  onTogglePin,
}: AllCategoriesSectionProps) => {
  const [showAll, setShowAll] = useState(false);

  if (!categoriesPending && allCats.length === 0) {
    return null;
  }

  const showGrid = showAll;

  return (
    <View className="w-full">
      <View className="flex-row items-center justify-between mb-3">
        <Text
          accessibilityRole="header"
          className="text-sm font-display font-semibold text-foreground"
        >
          Categories
        </Text>
        {!categoriesPending && (
          <ShowAllToggle
            showAll={showAll}
            total={allCats.length}
            onToggle={() => setShowAll((v) => !v)}
          />
        )}
      </View>

      {showGrid ? (
        <CategoryGrid
          cats={allCats}
          activeCategory={activeCategory}
          pending={categoriesPending}
          isPinned={isPinned}
          isTogglingPin={isTogglingPin}
          onSelectCategory={onSelectCategory}
          onTogglePin={onTogglePin}
        />
      ) : (
        <CategoryPillsRow
          cats={remainingCats}
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
        />
      )}

      {showGrid && !hasPinned && !categoriesPending && <PinHint />}
    </View>
  );
};

export default AllCategoriesSection;
