import React from 'react';
import { View, Text } from 'react-native';
import { Images, Users, type LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

function mediaSummary(photoCount: number, videoCount: number): string {
  const parts = [
    photoCount > 0 ? `${photoCount} ${photoCount === 1 ? 'photo' : 'photos'}` : null,
    videoCount > 0 ? `${videoCount} ${videoCount === 1 ? 'video' : 'videos'}` : null,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : 'No photos';
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  divider = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  divider?: boolean;
}) {
  return (
    <View
      className={cn('flex-row items-center gap-3 px-4 py-3', divider && 'border-t border-border')}
    >
      <View className="h-9 w-9 items-center justify-center rounded-full bg-accent">
        <Icon size={16} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-xs text-muted-foreground">{label}</Text>
        <Text className="text-sm font-medium text-foreground" numberOfLines={2}>
          {value}
        </Text>
      </View>
    </View>
  );
}

type Props = {
  sharingLabel: string;
  photoCount: number;
  videoCount: number;
};

function ConfirmSummary({ sharingLabel, photoCount, videoCount }: Props) {
  return (
    <View className="overflow-hidden rounded-xl border border-border bg-card">
      <SummaryRow icon={Users} label="Sharing with" value={sharingLabel} />
      <SummaryRow
        icon={Images}
        label="Media"
        value={mediaSummary(photoCount, videoCount)}
        divider
      />
    </View>
  );
}

export default ConfirmSummary;
