import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Star } from 'lucide-react-native';
import type { CategoryRatingDimension } from '~/features/rex-create/types/categoryCreateConfig';
import { Theme } from '~/shared/theme/Theme';
import { cn } from '~/shared/lib/ui/styles';

function scaleLine(left: string | undefined, right: string | undefined): string {
  return [left ? `1 = ${left}` : null, right ? `5 = ${right}` : null].filter(Boolean).join(' · ');
}

type Props = {
  sectionTitle?: string;
  dimensions: CategoryRatingDimension[];
  scores: Record<string, number | null>;
  onStarChange: (code: string, value: number) => void;
};

function ScorecardStarsTable({
  sectionTitle = 'Star ratings',
  dimensions,
  scores,
  onStarChange,
}: Props) {
  const [toggleOverride, setToggleOverride] = useState<Record<string, boolean>>({});

  const handleToggle = (code: string, enabled: boolean) => {
    setToggleOverride((prev) => ({ ...prev, [code]: enabled }));
    if (!enabled) onStarChange(code, 0);
  };

  return (
    <View>
      <Text className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {sectionTitle}
      </Text>
      <View>
        {dimensions.map((dim, index) => {
          const value = scores[dim.code] ?? 0;
          const isLast = index === dimensions.length - 1;
          const scaleLeft = dim.scale_left?.trim();
          const scaleRight = dim.scale_right?.trim();
          const hasScaleLabels = Boolean(scaleLeft || scaleRight);
          const isConditional = Boolean(dim.show_toggle);
          const ratingVisible = !isConditional || (toggleOverride[dim.code] ?? value > 0);

          return (
            <View key={dim.code} className={cn('py-4', !isLast && 'border-b border-border')}>
              {isConditional ? (
                <View className="mb-2 flex-row items-center justify-between gap-3">
                  <Text className="min-w-0 flex-1 text-sm text-foreground">
                    Include {dim.display_label}?
                  </Text>
                  <Pressable
                    onPress={() => handleToggle(dim.code, !ratingVisible)}
                    accessibilityRole="switch"
                    accessibilityState={{ checked: ratingVisible }}
                    accessibilityLabel={`Include ${dim.display_label}`}
                    hitSlop={4}
                    className={cn(
                      'h-5 w-9 justify-center rounded-full px-0.5 active:opacity-90',
                      ratingVisible ? 'bg-primary' : 'bg-border',
                    )}
                  >
                    <View
                      className={cn(
                        'h-4 w-4 rounded-full bg-white shadow-sm',
                        ratingVisible ? 'self-end' : 'self-start',
                      )}
                    />
                  </Pressable>
                </View>
              ) : null}

              {ratingVisible ? (
                <>
                  <View>
                    <Text className="text-[15px] font-semibold text-foreground">
                      {dim.display_label}
                    </Text>
                    {dim.description ? (
                      <Text className="mt-0.5 text-sm text-muted-foreground">
                        {dim.description}
                      </Text>
                    ) : null}
                  </View>
                  <View className="mt-2.5 flex-row gap-1.5 self-start">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= value;
                      return (
                        <Pressable
                          key={star}
                          hitSlop={4}
                          onPress={() => onStarChange(dim.code, star === value ? 0 : star)}
                          accessibilityRole="button"
                          accessibilityLabel={`${dim.display_label}: ${active ? star : 'zero'} of 5 stars`}
                          className="active:opacity-90"
                        >
                          <Star
                            size={28}
                            color={active ? Theme.colors.ratingStar : Theme.colors.border}
                            fill={active ? Theme.colors.ratingStar : 'transparent'}
                          />
                        </Pressable>
                      );
                    })}
                  </View>
                  {hasScaleLabels ? (
                    <Text className="mt-1.5 text-xs text-muted-foreground">
                      {scaleLine(scaleLeft, scaleRight)}
                    </Text>
                  ) : null}
                </>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default ScorecardStarsTable;
