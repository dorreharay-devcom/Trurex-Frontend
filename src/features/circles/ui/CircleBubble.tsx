import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { Check, Plus } from 'lucide-react-native';
import type { CircleIconKind } from '~/shared/types/circles';
import { CircleGlyph } from '~/features/circles/ui/CircleGlyph';
import { Theme } from '~/shared/theme/Theme';
import { rgbaFromHexColor } from '~/shared/lib/ui/color';
import { cn } from '~/shared/lib/ui/styles';

const RING_ALPHA = 0.45;

type Props = {
  title: string;
  subtitle?: string;
  iconKind: CircleIconKind;
  accent: string;
  iconBg: string;
  pending?: boolean;
  selected?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export function CircleBubble({
  title,
  subtitle,
  iconKind,
  accent,
  iconBg,
  pending = false,
  selected,
  disabled = false,
  onPress,
}: Props) {
  const selectable = selected != null;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={selectable ? 'checkbox' : 'button'}
      accessibilityState={selectable ? { checked: selected, disabled } : { disabled }}
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      className="w-[76px] items-center gap-1.5 active:opacity-70"
    >
      <View
        className={cn(
          'h-16 w-16 items-center justify-center rounded-full',
          selected ? 'border-[2.5px]' : 'border-[1.5px]',
          selected === false && 'opacity-45',
        )}
        style={{
          backgroundColor: iconBg,
          borderColor: selected ? accent : rgbaFromHexColor(accent, RING_ALPHA),
        }}
      >
        {pending ? (
          <ActivityIndicator color={accent} />
        ) : (
          <CircleGlyph iconKind={iconKind} color={accent} size={22} />
        )}
        {selected ? (
          <View
            className="absolute -bottom-0.5 -right-0.5 h-6 w-6 items-center justify-center rounded-full border-2 border-background"
            style={{ backgroundColor: accent }}
          >
            <Check size={12} color={Theme.colors.white} strokeWidth={3} />
          </View>
        ) : null}
      </View>
      <View className="w-full items-center">
        <Text className="text-center text-xs font-semibold text-foreground" numberOfLines={2}>
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-[11px] text-muted-foreground" numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

export function NewCircleBubble({
  disabled = false,
  onPress,
}: {
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel="New circle"
      className="w-[76px] items-center gap-1.5 active:opacity-70"
    >
      <View className="h-16 w-16 items-center justify-center rounded-full border border-dashed border-muted bg-card">
        <Plus size={22} color={Theme.colors.secondaryText} />
      </View>
      <Text className="text-xs font-semibold text-foreground">New</Text>
    </Pressable>
  );
}
