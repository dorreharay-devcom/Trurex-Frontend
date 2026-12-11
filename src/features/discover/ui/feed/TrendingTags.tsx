import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TrendingUp } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { useTrendingTags } from '~/features/discover/hooks/useTrendingTags';
import PillSkeletonRow from '~/features/discover/ui/feed/PillSkeletonRow';
import FilterSectionLabel from '~/features/discover/ui/filters/FilterSectionLabel';
import { buttonA11y } from '~/shared/lib/a11y';
import { cn } from '~/shared/lib/ui/styles';

type TrendingTagsProps = {
  activeTag: string | null;
  onToggleTag: (slug: string) => void;
};

const TrendingTags = ({ activeTag, onToggleTag }: TrendingTagsProps) => {
  const { data: trendingTags = [], isPending } = useTrendingTags();

  if (!isPending && trendingTags.length === 0) return null;

  return (
    <View>
      <FilterSectionLabel icon={<TrendingUp size={16} color={Theme.colors.primary} />}>
        Trending Now
      </FilterSectionLabel>
      {isPending ? (
        <PillSkeletonRow />
      ) : (
        <View className="flex-row flex-wrap gap-2">
          {trendingTags.map((tag) => {
            const active = activeTag === tag.slug;
            return (
              <TouchableOpacity
                key={tag.id}
                onPress={() => onToggleTag(tag.slug)}
                activeOpacity={0.7}
                className={cn(
                  'rounded-full border px-3 py-1.5',
                  active ? 'border-primary bg-primary' : 'border-border bg-card',
                )}
                {...buttonA11y(`#${tag.label}`, { selected: active })}
              >
                <Text
                  className={cn(
                    'text-xs',
                    active ? 'font-semibold text-primary-foreground' : 'text-muted-foreground',
                  )}
                >
                  #{tag.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default TrendingTags;
