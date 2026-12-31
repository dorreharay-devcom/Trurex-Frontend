import React from 'react';
import { Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';
import { Star, Users } from '~/shared/ui/icons';

type ScoreIcon = 'score' | 'network';

const SCORE_ICONS: Record<ScoreIcon, { Icon: LucideIcon; color: string; fill: string }> = {
  score: { Icon: Star, color: Theme.colors.ratingStar, fill: Theme.colors.ratingStar },
  network: { Icon: Users, color: Theme.colors.secondaryText, fill: 'transparent' },
};

type Props = {
  icon: ScoreIcon;
  score: number;
  label: string;
  caption: string;
  stretch: boolean;
};

function ScoreCard({ icon, score, label, caption, stretch }: Props) {
  const { Icon, color, fill } = SCORE_ICONS[icon];

  return (
    <View
      className={cn('gap-1 rounded-xl border border-border bg-card px-5 py-3', stretch && 'flex-1')}
    >
      <View className="flex-row items-center gap-1.5">
        <Icon size={16} color={color} fill={fill} />
        <Text className="text-lg font-bold text-foreground">{score.toFixed(1)} / 5</Text>
      </View>
      <Text className="text-sm font-medium text-foreground">{label}</Text>
      <Text className="text-xs text-muted-foreground">{caption}</Text>
    </View>
  );
}

export default ScoreCard;
