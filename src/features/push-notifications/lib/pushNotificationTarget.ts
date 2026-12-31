import type { Href } from 'expo-router';
import type { AccountMode } from '~/features/business-account/config/accountMode';
import type { MyProfile } from '~/features/business-account/types/myProfile';
import { NOTIFICATION_TYPE } from '~/shared/config/notificationTypes';
import { notificationOpenTarget } from '~/shared/lib/notification/helpers';
import type { AppNotification } from '~/shared/types/appNotification';
import { Routes, toRexRequestRoute, toRexRoute, toUserRoute } from '~/shared/config/routes';
import { trimmedString } from '~/shared/lib/data/guards';

type PushData = Record<string, unknown> | null | undefined;

function stringField(data: PushData, key: string): string {
  return trimmedString(data?.[key]);
}

function toAppNotificationShape(data: PushData): AppNotification {
  return {
    id: '',
    actor_id: stringField(data, 'actor_id') || null,
    type: stringField(data, 'type'),
    data: data ?? null,
    is_read: true,
    created_at: '',
    rex_id: stringField(data, 'rex_id'),
    comment_id: stringField(data, 'comment_id'),
    rex_request_id: stringField(data, 'rex_request_id') || stringField(data, 'request_id'),
  };
}

export function resolvePushNotificationHref(data: PushData): Href | null {
  const notification = toAppNotificationShape(data);

  const target = notificationOpenTarget(notification);
  if (target?.kind === 'rexRequest') return toRexRequestRoute(target.requestId);
  if (target?.kind === 'rex') return toRexRoute(target.rexId, target.options);
  if (target?.kind === 'user') return toUserRoute(target.userId);
  if (target?.kind === 'referrals') return Routes.Referrals;
  if (target?.kind === 'myBusinessPage') return Routes.MyBusinessPage;

  if (stringField(data, 'type') === NOTIFICATION_TYPE.tier_upgrade) return Routes.Profile;

  const rexId = stringField(data, 'rex_id') || stringField(data, 'recommendation_id');
  if (rexId) return toRexRoute(rexId);

  const actorId = stringField(data, 'actor_id') || stringField(data, 'user_id');
  if (actorId) return toUserRoute(actorId);

  return null;
}

export function resolvePushAccountMode(
  data: PushData,
  profiles: readonly MyProfile[],
): AccountMode | null {
  const profileId = stringField(data, 'profile_id');
  return profiles.find((profile) => profile.id === profileId)?.kind ?? null;
}
