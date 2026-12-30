import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TrendingUp } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import type { TagRow } from '~/features/discover/api/tagsApi';
import FilterSectionLabel from '~/features/discover/ui/filters/FilterSectionLabel';
import { buttonA11y } from '~/shared/lib/a11y';
import { cn } from '~/shared/lib/ui/styles';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const SKELETON_LINES = [
  [64, 80, 56, 60],
  [72, 56, 84],
] as const;

function TrendingTagsSkeleton() {
  return (
    <View className="gap-2">
      {SKELETON_LINES.map((widths, line) => (
        <View key={line} className="flex-row gap-2">
          {widths.map((width, i) => (
            <Skeleton key={i} className="h-8 rounded-full bg-border/40" style={{ width }} />
          ))}
        </View>
      ))}
    </View>
  );
}

type TrendingTagsProps = {
  tags: readonly TagRow[] | undefined;
  pending: boolean;
  activeTag: string | null;
  onToggleTag: (slug: string) => void;
};

const TrendingTags = ({ tags = [], pending, activeTag, onToggleTag }: TrendingTagsProps) => {
  if (!pending && tags.length === 0) return null;

  return (
    <View>
      <FilterSectionLabel icon={<TrendingUp size={16} color={Theme.colors.primary} />}>
        Trending Now
      </FilterSectionLabel>
      {pending ? (
        <TrendingTagsSkeleton />
      ) : (
        <View className="flex-row flex-wrap gap-2">
          {tags.map((tag) => {
            const active = activeTag === tag.slug;
            return (
              <TouchableOpacity
                key={tag.id}
                onPress={() => onToggleTag(tag.slug)}
                activeOpacity={0.7}
                className={cn(
                  'min-h-8 justify-center rounded-full border px-3',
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
