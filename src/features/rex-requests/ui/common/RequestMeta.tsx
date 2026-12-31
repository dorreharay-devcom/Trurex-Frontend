import React from 'react';
import { Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { formatCompactRelativeTime } from '~/shared/lib/data/date';
import { DEFAULT_NEED_BY, needByLabel } from '~/features/rex-requests/config/needBy';
import type { RexRequestRow } from '~/features/rex-requests/api/types';
import { isNeedByCurrent } from '~/features/rex-requests/lib/needByWindow';
import { CalendarClock, Globe, Users } from '~/shared/ui/icons';

type MetaItemProps = {
  icon: LucideIcon;
  label: string;
  truncate?: boolean;
};

export function RequestMetaItem({ icon: Icon, label, truncate = false }: MetaItemProps) {
  return (
    <View className={cn('flex-row items-center gap-1', truncate && 'min-w-0')}>
      <Icon size={12} color={Theme.colors.secondaryText} />
      <Text
        className={cn('text-xs text-muted-foreground', truncate && 'min-w-0 flex-1')}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

type AskedLineProps = {
  name: string;
  createdAt: string;
};

export function RequestAskedLine({ name, createdAt }: AskedLineProps) {
  return (
    <Text className="min-w-0 shrink text-xs text-muted-foreground" numberOfLines={1}>
      <Text className="font-semibold text-foreground">{name}</Text>
      {` asked · ${formatCompactRelativeTime(createdAt)}`}
    </Text>
  );
}

type TimingAndAudienceProps = {
  request: RexRequestRow;
  showDefaults?: boolean;
};

export function RequestTimingAndAudience({ request, showDefaults = true }: TimingAndAudienceProps) {
  const circles = (request.circle_names ?? []).join(', ');
  const showNeedBy =
    showDefaults ||
    (request.need_by !== DEFAULT_NEED_BY && isNeedByCurrent(request.need_by, request.created_at));
  const showPublic = showDefaults && request.is_public;
  return (
    <>
      {showNeedBy ? (
        <RequestMetaItem icon={CalendarClock} label={needByLabel(request.need_by)} />
      ) : null}
      {showPublic ? <RequestMetaItem icon={Globe} label="Public" /> : null}
      {circles ? <RequestMetaItem icon={Users} label={circles} /> : null}
    </>
  );
}
