import React, { type ReactNode } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { ChevronRight } from '~/shared/ui/icons';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type Props = {
  icon: LucideIcon;
  label: string;
  hint?: string;
  hintLoading?: boolean;
  divider?: boolean;
  disabled?: boolean;
  trailing?: ReactNode;
  onPress?: () => void;
};

function rowClassName(divider: boolean): string {
  return cn('flex-row items-center gap-3 px-4 py-3.5', divider && 'border-t border-border');
}

function RowHint({ hint, loading }: { hint?: string; loading: boolean }) {
  if (loading) {
    return (
      <View className="h-4 justify-center">
        <Skeleton className="h-3 w-24 rounded bg-border/40" />
      </View>
    );
  }
  return hint ? <Text className="text-xs text-muted-foreground">{hint}</Text> : null;
}

export function SettingsRowSkeleton({ divider = false }: { divider?: boolean }) {
  return (
    <View className={rowClassName(divider)}>
      <Skeleton className="h-9 w-9 rounded-full bg-border/40" />
      <View className="min-w-0 flex-1 gap-1.5">
        <Skeleton className="h-4 w-32 rounded bg-border/40" />
        <Skeleton className="h-3 w-48 rounded bg-border/40" />
      </View>
    </View>
  );
}

function SettingsRow({
  icon: Icon,
  label,
  hint,
  hintLoading = false,
  divider = false,
  disabled,
  trailing,
  onPress,
}: Props) {
  const content = (
    <>
      <View className="h-9 w-9 items-center justify-center rounded-full bg-accent">
        <Icon size={17} color={Theme.colors.accentForeground} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-[15px] font-medium text-foreground">{label}</Text>
        <RowHint hint={hint} loading={hintLoading} />
      </View>
      {trailing ?? (onPress ? <ChevronRight size={18} color={Theme.colors.muted} /> : null)}
    </>
  );

  if (!onPress) {
    return (
      <View accessible accessibilityLabel={label} className={rowClassName(divider)}>
        {content}
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      className={cn(rowClassName(divider), 'disabled:opacity-50')}
    >
      {content}
    </TouchableOpacity>
  );
}

export default SettingsRow;
