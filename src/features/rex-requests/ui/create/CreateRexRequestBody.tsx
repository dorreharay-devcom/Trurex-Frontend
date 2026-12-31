import React, { type ComponentType } from 'react';
import { View, Animated as RNAnimated } from 'react-native';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import StepSkeleton from '~/features/rex-create/ui/StepSkeleton';
import type { RexRequestStepId } from '~/features/rex-requests/config/steps';
import type { CreateRexRequestFlow } from '~/features/rex-requests/hooks/create/useCreateRexRequestWizard';
import DetailsStep from '~/features/rex-requests/ui/create/steps/DetailsStep';
import CategoryStep from '~/features/rex-requests/ui/create/steps/CategoryStep';
import NeedByStep from '~/features/rex-requests/ui/create/steps/NeedByStep';
import CirclesStep from '~/features/rex-requests/ui/create/steps/CirclesStep';
import ConfirmStep from '~/features/rex-requests/ui/create/steps/ConfirmStep';

const STEP_COMPONENTS: Record<RexRequestStepId, ComponentType<{ flow: CreateRexRequestFlow }>> = {
  details: DetailsStep,
  category: CategoryStep,
  needBy: NeedByStep,
  circles: CirclesStep,
  confirm: ConfirmStep,
};

type Props = {
  flow: CreateRexRequestFlow;
  stepOpacity: RNAnimated.Value;
};

function CreateRexRequestBody({ flow, stepOpacity }: Props) {
  if (flow.initialLoading) {
    return <StepSkeleton />;
  }
  if (flow.initialLoadError) {
    return (
      <QueryErrorState
        title="Couldn't load this request"
        message="It may no longer be editable. Check your connection and try again."
      />
    );
  }

  const Step = STEP_COMPONENTS[flow.stepId];

  return (
    <View className="min-h-0 w-full flex-1">
      <RNAnimated.View key={flow.stepId} style={{ flex: 1, width: '100%', opacity: stepOpacity }}>
        <Step flow={flow} />
      </RNAnimated.View>
    </View>
  );
}

export default CreateRexRequestBody;
