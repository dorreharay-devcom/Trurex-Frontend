import type { NeedBy } from '~/features/rex-requests/config/needBy';
import type { RexRequestStepId } from '~/features/rex-requests/config/steps';

export type RexRequestStepState = {
  lookingForText: string;
  selectedCategoryCount: number;
  needBy: NeedBy | null;
  selectedCircleCount: number;
};

const STEP_GUARDS: Record<RexRequestStepId, (state: RexRequestStepState) => boolean> = {
  details: (state) => state.lookingForText.trim().length > 0,
  category: (state) => state.selectedCategoryCount > 0,
  needBy: (state) => state.needBy != null,
  circles: (state) => state.selectedCircleCount > 0,
  confirm: () => true,
};

export function canProceedRexRequestStep(
  stepId: RexRequestStepId,
  state: RexRequestStepState,
): boolean {
  return STEP_GUARDS[stepId](state);
}
