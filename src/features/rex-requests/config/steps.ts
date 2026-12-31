export const REX_REQUEST_STEP_ORDER = [
  'details',
  'category',
  'needBy',
  'circles',
  'confirm',
] as const;

export type RexRequestStepId = (typeof REX_REQUEST_STEP_ORDER)[number];
