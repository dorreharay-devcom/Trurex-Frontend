import type { Href } from 'expo-router';
import type { Tab } from '~/shared/config/mainTabs';

export const Routes = {
  Main: '/discover',
  Profile: '/profile',
  ProfileEdit: '/edit-profile',
  ProfileBlocked: '/blocked-users',
  ProfileEditBusiness: '/profile/edit-business',
  MyBusinessPage: '/profile?view=page',
  Gems: '/gems',
  Circles: '/circles',
  Create: '/create',
  Login: '/login',
  Signup: '/signup',
  BusinessSignup: '/business-signup',
  Onboarding: '/onboarding',
  ForgotPassword: '/forgot-password',
  ResetPassword: '/reset-password',
  Mfa: '/mfa',
  Terms: '/terms',
  CommunityGuidelines: '/community-guidelines',
  Privacy: '/privacy',
  Referrals: '/referrals',
  Settings: '/settings',
} as const satisfies Record<string, Href>;

export function toUserRoute(userId: string): Href {
  return `/user/${userId}`;
}

export function toProfileItemsRoute(userId: string, section: string): Href {
  return `/profile-items/${userId}/${section}`;
}

export function toConnectionsRoute(userId: string, tab: string): Href {
  return `/connections/${userId}/${tab}`;
}

export function toRexRoute(
  rexId: string,
  options?: { scrollToCommentId?: string; scrollToComments?: boolean; tab?: Tab },
): Href {
  const params = new URLSearchParams();
  if (options?.scrollToCommentId) params.set('commentId', options.scrollToCommentId);
  else if (options?.scrollToComments) params.set('comments', '1');
  if (options?.tab) params.set('tab', options.tab);
  const qs = params.toString();
  return `/rex/${rexId}${qs ? `?${qs}` : ''}`;
}

export function toCreateRoute(options?: { editRexId?: string; step?: string }): Href {
  const params = new URLSearchParams();
  if (options?.editRexId) params.set('edit', options.editRexId);
  params.set('step', options?.step ?? 'search');
  return `/create?${params.toString()}`;
}

export function toCreateRexRequestRoute(options?: { editRequestId?: string }): Href {
  const params = new URLSearchParams();
  if (options?.editRequestId) params.set('edit', options.editRequestId);
  const qs = params.toString();
  return `/create-rex-request${qs ? `?${qs}` : ''}`;
}

export function toRexRequestRoute(requestId: string, tab?: Tab): Href {
  return tab ? `/rex-request/${requestId}?tab=${tab}` : `/rex-request/${requestId}`;
}

export function toBusinessRoute(rexId: string, tab: Tab): Href {
  return `/business/${rexId}?tab=${tab}`;
}

export function toCircleRoute(circleId: string): Href {
  return `/circle/${circleId}`;
}

export function toSignupRoute(options?: { referralCode?: string }): string {
  const params = new URLSearchParams();
  if (options?.referralCode) params.set('ref', options.referralCode);
  const qs = params.toString();
  return `/signup${qs ? `?${qs}` : ''}`;
}

export function toCreateWishListItemRoute(): Href {
  return '/create-wish-list-item';
}

export function toUserWishListRoute(userId: string, tab: Tab): Href {
  return `/wish-list/${userId}?tab=${tab}`;
}

export function toWishListItemRoute(itemId: string, tab: Tab): Href {
  return `/wish-list-item/${itemId}?tab=${tab}`;
}
