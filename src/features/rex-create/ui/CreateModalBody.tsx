import React, { type ReactNode } from 'react';
import { View, Animated as RNAnimated } from 'react-native';
import { STEP_ID, type CreateRecStepId } from '~/features/rex-create/types/create';
import type { CreateRecFlow } from '~/features/rex-create/hooks/useCreateRecWizard';
import type { CreateConfigState } from '~/features/rex-create/hooks/useCategoryCreateConfig';
import {
  useDisplayCircles,
  type DisplayCirclesState,
} from '~/features/circles/hooks/useDisplayCircles';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import StepSkeleton from './StepSkeleton';
import {
  SearchStep,
  Category,
  SubCategory,
  BrandProduct,
  ScorecardStep,
  MediaStep,
  CirclesStep,
  ConfirmStep,
} from './steps';

type StepContext = {
  flow: CreateRecFlow;
  config: CreateConfigState;
  circles: DisplayCirclesState;
  onTagLocation: () => void;
  tagLocationLoading: boolean;
};

const STEP_CONTENT: Record<CreateRecStepId, (context: StepContext) => ReactNode> = {
  [STEP_ID.search]: ({ flow, onTagLocation, tagLocationLoading }) => (
    <SearchStep flow={flow} onTagLocation={onTagLocation} tagLocationLoading={tagLocationLoading} />
  ),
  [STEP_ID.category]: ({ flow }) => (
    <Category
      selectedCategoryId={flow.category.selectedCategoryId}
      onSelectCategory={flow.category.setSelectedCategoryId}
      autoSuggestedCategoryId={flow.category.autoSuggestedCategoryId}
    />
  ),
  [STEP_ID.type]: ({ flow, config }) => (
    <SubCategory
      subCategories={config.subcategoryOptions}
      selected={flow.category.selectedSubcategoryCode}
      onSelect={flow.category.setSelectedSubcategoryCode}
    />
  ),
  [STEP_ID.brandProduct]: ({ flow }) => (
    <BrandProduct
      brandName={flow.productBrand.brandName}
      onChangeBrandName={flow.productBrand.setBrandName}
      productName={flow.productBrand.productName}
      onChangeProductName={flow.productBrand.setProductName}
    />
  ),
  [STEP_ID.scorecard]: ({ flow, config }) => <ScorecardStep flow={flow} config={config} />,
  [STEP_ID.media]: ({ flow }) => <MediaStep flow={flow} />,
  [STEP_ID.circles]: ({ flow, circles }) => <CirclesStep flow={flow} circles={circles} />,
  [STEP_ID.confirm]: ({ flow, config, circles }) => (
    <ConfirmStep flow={flow} config={config} circleTitleLookup={circles.circleTitleLookup} />
  ),
};

type Props = {
  visible: boolean;
  flow: CreateRecFlow;
  config: CreateConfigState;
  stepOpacity: RNAnimated.Value;
  onTagLocation: () => void;
  tagLocationLoading: boolean;
  initialLoading?: boolean;
  loadError?: boolean;
  onRetryLoad?: () => void;
};

const CreateModalBody = ({
  visible,
  flow,
  config,
  stepOpacity,
  onTagLocation,
  tagLocationLoading,
  initialLoading = false,
  loadError = false,
  onRetryLoad,
}: Props) => {
  const circles = useDisplayCircles({
    visible: visible && !loadError,
    onLoaded: flow.circles.ensureDefaultCircleSelectionFromApiOrder,
  });
  const { stepId } = flow.nav;

  return (
    <View className="min-h-0 w-full flex-1">
      <RNAnimated.View key={stepId} style={{ flex: 1, width: '100%', opacity: stepOpacity }}>
        {loadError ? (
          <QueryErrorState
            title="Couldn't load this Rex"
            message="It may no longer be editable. Check your connection and try again."
            onRetry={onRetryLoad}
          />
        ) : initialLoading ? (
          <StepSkeleton />
        ) : (
          STEP_CONTENT[stepId]({ flow, config, circles, onTagLocation, tagLocationLoading })
        )}
      </RNAnimated.View>
    </View>
  );
};

export default CreateModalBody;
