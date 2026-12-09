import React from 'react';
import { Text, View } from 'react-native';
import { CalendarClock, Globe, Users, type LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { formatCompactRelativeTime } from '~/shared/lib/data/date';
import { needByLabel } from '~/features/rex-requests/config/needBy';
import type { RexRequestRow } from '~/features/rex-requests/api/types';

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
  resolved?: boolean;
};

export function RequestAskedLine({ name, createdAt, resolved = false }: AskedLineProps) {
  return (
    <Text
      className="min-w-0 flex-1 text-[11px] font-semibold text-accent-foreground"
      numberOfLines={1}
    >
      <Text className="uppercase tracking-[1.5px]">{name} asked</Text>
      <Text className="font-medium"> · {formatCompactRelativeTime(createdAt)}</Text>
      {resolved ? <Text className="uppercase tracking-[1.5px]"> · Resolved</Text> : null}
    </Text>
  );
}

export function RequestTimingAndAudience({ request }: { request: RexRequestRow }) {
  const circles = (request.circle_names ?? []).join(', ');
  return (
    <>
      <RequestMetaItem icon={CalendarClock} label={needByLabel(request.need_by)} />
      {request.is_public ? <RequestMetaItem icon={Globe} label="Public" /> : null}
      {circles ? <RequestMetaItem icon={Users} label={circles} /> : null}
    </>
  );
}
