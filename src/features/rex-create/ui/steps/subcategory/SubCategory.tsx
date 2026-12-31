import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import type { RexSubcategoryOption } from '~/features/rex-create/lib/categories';
import StepTitle from '~/shared/ui/layout/StepTitle';
import { MODAL_BODY_CLASS } from '~/shared/config/layout';
import { cn } from '~/shared/lib/ui/styles';
import SubCategoryRow from './common/SubCategoryRow';

type Props = {
  subCategories: RexSubcategoryOption[];
  selected: string | null;
  onSelect: (code: string) => void;
};

function SubCategory({ subCategories, selected, onSelect }: Props) {
  return (
    <ScrollView
      className="flex-1"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center pb-36"
    >
      <View className={cn(MODAL_BODY_CLASS, 'gap-6')}>
        <View className="items-center gap-2">
          <StepTitle>What type of recommendation?</StepTitle>
          <Text className="text-center text-sm text-muted-foreground">
            Select the sub-category that best describes your experience
          </Text>
        </View>

        <View className="gap-2.5">
          {subCategories.map((option) => (
            <SubCategoryRow
              key={option.code}
              option={option}
              selected={selected === option.code}
              onSelect={onSelect}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

export default SubCategory;
