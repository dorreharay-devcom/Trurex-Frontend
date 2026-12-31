import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { WishListWizardFlow } from '~/features/wish-list/hooks/create/useWishListItemWizard';
import WishListPreviewCard from '~/features/wish-list/ui/create/steps/common/WishListPreviewCard';
import StepTitle from '~/shared/ui/layout/StepTitle';
import { MODAL_BODY_CLASS } from '~/shared/config/layout';

type Props = {
  flow: WishListWizardFlow;
};

function ConfirmStep({ flow }: Props) {
  return (
    <ScrollView
      className="flex-1"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center pb-36"
    >
      <View className={`${MODAL_BODY_CLASS} gap-6`}>
        <View className="items-center gap-2">
          <StepTitle>
            {flow.isEditMode ? 'Save your changes?' : 'Add this to your Wishlist?'}
          </StepTitle>
          <Text className="text-center text-sm text-muted-foreground">
            Here&apos;s a preview of your Wishlist item.
          </Text>
        </View>

        <WishListPreviewCard
          brandName={flow.brandName}
          productName={flow.productName}
          size={flow.size}
          colour={flow.colour}
          note={flow.note}
          photoPath={flow.coverPath}
          tagSlugs={[...flow.tags.selected]}
        />
      </View>
    </ScrollView>
  );
}

export default ConfirmStep;
