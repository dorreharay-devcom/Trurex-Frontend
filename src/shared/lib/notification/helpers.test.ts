import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NOTIFICATION_TYPE } from '~/shared/config/notificationTypes';
import type { AppNotification } from '~/shared/types/appNotification';
import {
  canShowFollowBack,
  isFollowableNotificationType,
  notificationActorLabel,
  notificationDescription,
  notificationOpenTarget,
  notificationRelativeTime,
  notificationRexDeepLink,
  notificationRexRequestDeepLink,
} from '~/shared/lib/notification/helpers';

function notification(overrides: Partial<AppNotification> = {}): AppNotification {
  return {
    id: 'n1',
    actor_id: 'actor-1',
    type: NOTIFICATION_TYPE.comment,
    data: null,
    is_read: false,
    created_at: '2026-12-28T10:00:00.000Z',
    ...overrides,
  };
}

describe('notificationRexDeepLink', () => {
  it('ignores types that do not open a rex', () => {
    expect(
      notificationRexDeepLink(notification({ type: NOTIFICATION_TYPE.follow, rex_id: 'rex-1' })),
    ).toBeNull();
    expect(
      notificationRexDeepLink(
        notification({ type: NOTIFICATION_TYPE.rex_request, rex_id: 'rex-1' }),
      ),
    ).toBeNull();
  });

  it('scrolls to the exact comment when the notification names one', () => {
    expect(
      notificationRexDeepLink(
        notification({ type: NOTIFICATION_TYPE.reaction, rex_id: ' rex-1 ', comment_id: ' c-1 ' }),
      ),
    ).toEqual({ rexId: 'rex-1', options: { scrollToCommentId: 'c-1' } });
  });

  it('scrolls to the comments for comment types without a comment id', () => {
    for (const type of [
      NOTIFICATION_TYPE.comment,
      NOTIFICATION_TYPE.comment_reply,
      NOTIFICATION_TYPE.reply,
      NOTIFICATION_TYPE.comment_mention,
    ]) {
      expect(
        notificationRexDeepLink(notification({ type, rex_id: 'rex-1', comment_id: '  ' })),
      ).toEqual({ rexId: 'rex-1', options: { scrollToComments: true } });
    }
  });

  it('opens the rex at the top for reactions and thanks', () => {
    for (const type of [
      NOTIFICATION_TYPE.reaction,
      NOTIFICATION_TYPE.thank,
      NOTIFICATION_TYPE.first_thank,
      NOTIFICATION_TYPE.milestone_thank,
    ]) {
      expect(notificationRexDeepLink(notification({ type, rex_id: 'rex-1' }))).toEqual({
        rexId: 'rex-1',
        options: {},
      });
    }
  });

  it('falls back to the recommendation id in the payload', () => {
    expect(
      notificationRexDeepLink(
        notification({ rex_id: ' ', data: { recommendation_id: ' rex-2 ' } }),
      ),
    ).toEqual({ rexId: 'rex-2', options: { scrollToComments: true } });
  });

  it('returns null when no rex id can be found', () => {
    expect(notificationRexDeepLink(notification({ rex_id: null, data: null }))).toBeNull();
    expect(notificationRexDeepLink(notification({ data: { recommendation_id: 42 } }))).toBeNull();
  });
});

describe('notificationRexRequestDeepLink', () => {
  it('ignores types that do not open a rex request', () => {
    expect(
      notificationRexRequestDeepLink(
        notification({ type: NOTIFICATION_TYPE.comment, rex_request_id: 'req-1' }),
      ),
    ).toBeNull();
  });

  it('reads the request id, then the payload', () => {
    expect(
      notificationRexRequestDeepLink(
        notification({ type: NOTIFICATION_TYPE.rex_request, rex_request_id: ' req-1 ' }),
      ),
    ).toBe('req-1');
    expect(
      notificationRexRequestDeepLink(
        notification({
          type: NOTIFICATION_TYPE.rex_request_response,
          data: { rex_request_id: ' req-2 ' },
        }),
      ),
    ).toBe('req-2');
    expect(
      notificationRexRequestDeepLink(notification({ type: NOTIFICATION_TYPE.rex_request })),
    ).toBeNull();
  });
});

describe('notificationOpenTarget', () => {
  it('opens the rex request first, even for a comment mention on a rex', () => {
    expect(
      notificationOpenTarget(
        notification({
          type: NOTIFICATION_TYPE.comment_mention,
          rex_id: 'rex-1',
          rex_request_id: 'req-1',
        }),
      ),
    ).toEqual({ kind: 'rexRequest', requestId: 'req-1' });
  });

  it('opens the rex with its scroll options', () => {
    expect(
      notificationOpenTarget(
        notification({ type: NOTIFICATION_TYPE.comment_mention, rex_id: 'rex-1' }),
      ),
    ).toEqual({ kind: 'rex', rexId: 'rex-1', options: { scrollToComments: true } });
  });

  it('opens referrals for referral notifications', () => {
    expect(
      notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.referral_signup })),
    ).toEqual({ kind: 'referrals' });
    expect(
      notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.referral_activation })),
    ).toEqual({ kind: 'referrals' });
  });

  it('opens the business page after a claim approval', () => {
    expect(
      notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.business_claim_approved })),
    ).toEqual({ kind: 'myBusinessPage' });
  });

  it('opens the actor profile for follow and trust notifications', () => {
    for (const type of [
      NOTIFICATION_TYPE.follow,
      NOTIFICATION_TYPE.following,
      NOTIFICATION_TYPE.new_follower,
      NOTIFICATION_TYPE.trusted,
    ]) {
      expect(notificationOpenTarget(notification({ type, actor_id: ' actor-1 ' }))).toEqual({
        kind: 'user',
        userId: 'actor-1',
      });
    }
  });

  it('returns null when there is nowhere to go', () => {
    expect(
      notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.follow, actor_id: null })),
    ).toBeNull();
    expect(
      notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.trusted, actor_id: '  ' })),
    ).toBeNull();
    expect(notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.comment }))).toBeNull();
    expect(
      notificationOpenTarget(notification({ type: NOTIFICATION_TYPE.tier_upgrade })),
    ).toBeNull();
    expect(notificationOpenTarget(notification({ type: 'something_new' }))).toBeNull();
  });
});

describe('isFollowableNotificationType', () => {
  it('matches only the follow notifications', () => {
    expect(isFollowableNotificationType(NOTIFICATION_TYPE.follow)).toBe(true);
    expect(isFollowableNotificationType(NOTIFICATION_TYPE.following)).toBe(true);
    expect(isFollowableNotificationType(NOTIFICATION_TYPE.new_follower)).toBe(true);
    expect(isFollowableNotificationType(NOTIFICATION_TYPE.trusted)).toBe(false);
    expect(isFollowableNotificationType(NOTIFICATION_TYPE.follow_request)).toBe(false);
  });
});

describe('canShowFollowBack', () => {
  it('needs a follow type, an actor and the backend flag', () => {
    expect(
      canShowFollowBack(notification({ type: NOTIFICATION_TYPE.follow, show_followback: true })),
    ).toBe(true);
    expect(
      canShowFollowBack(notification({ type: NOTIFICATION_TYPE.comment, show_followback: true })),
    ).toBe(false);
    expect(
      canShowFollowBack(
        notification({ type: NOTIFICATION_TYPE.follow, actor_id: ' ', show_followback: true }),
      ),
    ).toBe(false);
    expect(canShowFollowBack(notification({ type: NOTIFICATION_TYPE.new_follower }))).toBe(false);
    expect(
      canShowFollowBack(
        notification({ type: NOTIFICATION_TYPE.following, show_followback: false }),
      ),
    ).toBe(false);
  });
});

describe('notificationActorLabel', () => {
  it('prefers the display name, then the handle, then Someone', () => {
    expect(
      notificationActorLabel(notification({ actor_display_name: ' Ann ', actor_handle: 'ann' })),
    ).toBe('Ann');
    expect(
      notificationActorLabel(notification({ actor_display_name: ' ', actor_handle: 'ann' })),
    ).toBe('@ann');
    expect(notificationActorLabel(notification({ actor_handle: ' @ann ' }))).toBe('@ann');
    expect(notificationActorLabel(notification({ actor_handle: null }))).toBe('Someone');
  });
});

describe('notificationDescription', () => {
  it('uses the backend title when present', () => {
    expect(
      notificationDescription(
        notification({ type: NOTIFICATION_TYPE.business_claim_approved, title: 'Custom title' }),
      ),
    ).toBe('Custom title');
  });

  it('describes a business claim approval', () => {
    expect(
      notificationDescription(notification({ type: NOTIFICATION_TYPE.business_claim_approved })),
    ).toBe('Your business has been verified');
  });

  it('describes a trusted notification without the place', () => {
    expect(
      notificationDescription(
        notification({
          type: NOTIFICATION_TYPE.trusted,
          actor_display_name: 'Ann',
          data: { recommendation_title: 'Cafe' },
        }),
      ),
    ).toBe('Ann is now Trusted');
  });

  it('describes each notification type', () => {
    const expected: Record<string, string> = {
      [NOTIFICATION_TYPE.reaction]: 'Ann hearted your Rex',
      [NOTIFICATION_TYPE.comment]: 'Ann commented on your Rex',
      [NOTIFICATION_TYPE.comment_reply]: 'Ann replied to your comment',
      [NOTIFICATION_TYPE.reply]: 'Ann replied to your comment',
      [NOTIFICATION_TYPE.comment_mention]: 'Ann tagged you in a comment',
      [NOTIFICATION_TYPE.save]: 'Ann saved your Rex',
      [NOTIFICATION_TYPE.follow]: 'Ann started following you',
      [NOTIFICATION_TYPE.following]: 'Ann started following you',
      [NOTIFICATION_TYPE.new_follower]: 'Ann started following you',
      [NOTIFICATION_TYPE.follow_request]: 'Ann wants to follow you',
      [NOTIFICATION_TYPE.follow_request_accepted]: 'Ann accepted your follow request',
      [NOTIFICATION_TYPE.message]: 'Ann sent you a message',
      [NOTIFICATION_TYPE.tier_upgrade]: 'Ann reached a new RexScore tier',
      [NOTIFICATION_TYPE.thank]: 'Ann thanked your Rex',
      [NOTIFICATION_TYPE.first_thank]: 'Ann thanked your Rex',
      [NOTIFICATION_TYPE.milestone_thank]: 'Ann thanked your Rex',
      [NOTIFICATION_TYPE.rex_request]: 'Ann posted a Rex Request to your circle',
      [NOTIFICATION_TYPE.rex_request_response]: 'Ann responded to your Rex Request',
      [NOTIFICATION_TYPE.referral_signup]: 'Ann joined TruRex using your referral code',
      [NOTIFICATION_TYPE.referral_activation]: 'Ann posted their first Rex',
      something_new: 'Ann interacted with your Rex',
    };
    for (const [type, description] of Object.entries(expected)) {
      expect(notificationDescription(notification({ type, actor_display_name: 'Ann' }))).toBe(
        description,
      );
    }
  });

  it('appends the place name from the payload', () => {
    expect(
      notificationDescription(
        notification({
          type: NOTIFICATION_TYPE.comment,
          actor_handle: 'ann',
          data: { recommendation_title: ' Cafe Luna ' },
        }),
      ),
    ).toBe('@ann commented on your Rex — Cafe Luna');
    expect(
      notificationDescription(
        notification({ type: NOTIFICATION_TYPE.comment, data: { recommendation_title: 7 } }),
      ),
    ).toBe('Someone commented on your Rex');
  });
});

describe('notificationRelativeTime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-28T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('formats the age of the notification', () => {
    expect(notificationRelativeTime('2026-12-28T11:59:30.000Z')).toBe('just now');
    expect(notificationRelativeTime('2026-12-28T11:55:00.000Z')).toBe('5m ago');
    expect(notificationRelativeTime('2026-12-28T09:00:00.000Z')).toBe('3h ago');
    expect(notificationRelativeTime('2026-12-26T12:00:00.000Z')).toBe('2d ago');
    expect(notificationRelativeTime('2026-12-14T12:00:00.000Z')).toBe('2w ago');
    expect(notificationRelativeTime('2026-09-05T12:00:00.000Z')).toBe('Sep 5');
  });

  it('is empty for an invalid date', () => {
    expect(notificationRelativeTime('not a date')).toBe('');
  });
});
