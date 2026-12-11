import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { ChevronDown, ChevronUp } from 'lucide-react-native';
import type { CategoryTagOption } from '~/features/rex-create/types/categoryCreateConfig';
import { groupTagOptionsByTagGroup } from '~/features/rex-create/lib/configMerge';
import { Theme } from '~/shared/theme/Theme';
import SelectChip from '~/shared/ui/primitives/SelectChip';

type Props = {
  tagOptions: CategoryTagOption[];
  selectedSlugs: string[];
  onToggle: (slug: string) => void;
};

function groupKey(groupTitle: string): string {
  return groupTitle || '__ungrouped';
}

function groupLabel(groupTitle: string): string {
  return groupTitle.trim() ? groupTitle : 'Other';
}

function ScorecardTagOptions({ tagOptions, selectedSlugs, onToggle }: Props) {
  const groups = useMemo(() => groupTagOptionsByTagGroup(tagOptions), [tagOptions]);
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setOpenGroups(new Set());
  }, [groups]);

  const toggleGroup = useCallback((key: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  if (groups.length === 0) return null;

  return (
    <View className="gap-3">
      <Text className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        What applies?
      </Text>
      {groups.map((g) => {
        const key = groupKey(g.groupTitle);
        const open = openGroups.has(key);
        const selectedInGroup = g.tags.filter((t) => selectedSlugs.includes(t.slug)).length;

        return (
          <View key={key} className="overflow-hidden rounded-xl border border-border bg-card">
            <Pressable
              onPress={() => toggleGroup(key)}
              className="flex-row items-center justify-between gap-2 px-3 py-3 active:opacity-90"
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
              accessibilityLabel={`${groupLabel(g.groupTitle)}${selectedInGroup > 0 ? `, ${selectedInGroup} selected` : ''}`}
            >
              <Text className="min-w-0 flex-1 text-xs font-semibold uppercase tracking-wide text-foreground">
                {groupLabel(g.groupTitle).toUpperCase()}
                {selectedInGroup > 0 ? ` · ${selectedInGroup}` : ''}
              </Text>
              {open ? (
                <ChevronUp size={16} color={Theme.colors.secondaryText} />
              ) : (
                <ChevronDown size={16} color={Theme.colors.secondaryText} />
              )}
            </Pressable>
            {open ? (
              <View className="flex-row flex-wrap gap-2 px-3 pb-3">
                {g.tags.map((t) => {
                  const on = selectedSlugs.includes(t.slug);
                  return (
                    <SelectChip
                      key={t.slug}
                      label={t.label}
                      selected={on}
                      onPress={() => onToggle(t.slug)}
                    />
                  );
                })}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

export default ScorecardTagOptions;
