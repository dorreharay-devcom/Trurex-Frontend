import React, { type ComponentType } from 'react';
import { Animated as RNAnimated, View } from 'react-native';
import type { WishListStepId } from '~/features/wish-list/config/steps';
import type { WishListWizardFlow } from '~/features/wish-list/hooks/create/useWishListItemWizard';
import ConfirmStep from '~/features/wish-list/ui/create/steps/ConfirmStep';
import DetailsStep from '~/features/wish-list/ui/create/steps/DetailsStep';
import PhotoStep from '~/features/wish-list/ui/create/steps/PhotoStep';

const STEP_COMPONENTS: Record<WishListStepId, ComponentType<{ flow: WishListWizardFlow }>> = {
  details: DetailsStep,
  photo: PhotoStep,
  confirm: ConfirmStep,
};

type Props = {
  flow: WishListWizardFlow;
  stepOpacity: RNAnimated.Value;
};

function WishListWizardBody({ flow, stepOpacity }: Props) {
  const Step = STEP_COMPONENTS[flow.stepId];

  return (
    <View className="min-h-0 w-full flex-1">
      <RNAnimated.View key={flow.stepId} style={{ flex: 1, width: '100%', opacity: stepOpacity }}>
        <Step flow={flow} />
      </RNAnimated.View>
    </View>
  );
}

export default WishListWizardBody;
