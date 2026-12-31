import {
  BUSINESS_CLAIM_ERROR_CODE,
  BUSINESS_PROFILE_DELETE_ERROR_CODE,
} from '~/features/business-account/config/claim';
import { unknownErrorCode, unknownErrorMessage } from '~/shared/lib/data/guards';

type MessagesByCode = Readonly<Record<string, string>>;

const CLAIM_ERROR_MESSAGES: MessagesByCode = {
  [BUSINESS_CLAIM_ERROR_CODE.alreadyPending]: 'You already have a business claim under review.',
  [BUSINESS_CLAIM_ERROR_CODE.missingTarget]: 'Choose a business to claim.',
  [BUSINESS_CLAIM_ERROR_CODE.notAllowed]: 'Sign in to claim a business.',
  [BUSINESS_CLAIM_ERROR_CODE.placeAlreadyClaimed]: 'This business has already been claimed.',
};

const PROFILE_UPDATE_ERROR_MESSAGES: MessagesByCode = {
  [BUSINESS_CLAIM_ERROR_CODE.notAllowed]: 'Only business accounts can edit a business profile.',
  [BUSINESS_CLAIM_ERROR_CODE.notApproved]:
    'You can edit your business profile once your claim is verified.',
};

const PROFILE_DELETE_ERROR_MESSAGES: MessagesByCode = {
  [BUSINESS_PROFILE_DELETE_ERROR_CODE.missing]: 'There is no business profile to delete.',
  [BUSINESS_PROFILE_DELETE_ERROR_CODE.businessOnly]:
    'This is a business-only account. Delete the whole account instead.',
};

function messageForCode(messages: MessagesByCode, error: unknown, fallback: string): string {
  return messages[unknownErrorCode(error) ?? ''] ?? unknownErrorMessage(error, fallback);
}

export function isBusinessClaimAlreadyPending(error: unknown): boolean {
  return unknownErrorCode(error) === BUSINESS_CLAIM_ERROR_CODE.alreadyPending;
}

export function businessClaimErrorMessage(error: unknown): string {
  return messageForCode(
    CLAIM_ERROR_MESSAGES,
    error,
    'Could not submit your claim. Please try again.',
  );
}

export function businessProfileUpdateErrorMessage(error: unknown): string {
  return messageForCode(
    PROFILE_UPDATE_ERROR_MESSAGES,
    error,
    'Could not save your business profile. Please try again.',
  );
}

export function businessProfileDeleteErrorMessage(error: unknown): string {
  return messageForCode(
    PROFILE_DELETE_ERROR_MESSAGES,
    error,
    'Could not delete your business profile.',
  );
}
