import { describe, expect, it } from 'vitest';
import {
  BUSINESS_PROFILE_VIEW,
  parseBusinessProfileViewParam,
} from '~/features/business-account/config/businessProfileView';
import { Routes } from '~/shared/config/routes';

describe('parseBusinessProfileViewParam', () => {
  it('defaults to the business-as-user view', () => {
    expect(parseBusinessProfileViewParam('page')).toBe(BUSINESS_PROFILE_VIEW.page);
    expect(parseBusinessProfileViewParam('asUser')).toBe(BUSINESS_PROFILE_VIEW.asUser);
    expect(parseBusinessProfileViewParam('junk')).toBe(BUSINESS_PROFILE_VIEW.asUser);
    expect(parseBusinessProfileViewParam(undefined)).toBe(BUSINESS_PROFILE_VIEW.asUser);
  });

  it('keeps the My Business Page route in sync with the view param', () => {
    expect(Routes.MyBusinessPage).toBe(`${Routes.Profile}?view=${BUSINESS_PROFILE_VIEW.page}`);
  });
});
