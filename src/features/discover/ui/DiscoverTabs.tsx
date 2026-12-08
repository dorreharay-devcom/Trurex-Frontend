import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { DISCOVER_TABS, type DiscoverTab } from '~/features/discover/config/tabs';
import { tabA11y } from '~/shared/lib/a11y';
import { cn } from '~/shared/lib/ui/styles';

type Props = {
  activeTab: DiscoverTab;
  onChange: (tab: DiscoverTab) => void;
};

const DiscoverTabs = ({ activeTab, onChange }: Props) => (
  <View accessibilityRole="tablist" className="flex-row rounded-full bg-neutral-200/60 p-1">
    {DISCOVER_TABS.map((tab) => {
      const selected = activeTab === tab.id;
      return (
        <Pressable
          key={tab.id}
          onPress={() => onChange(tab.id)}
          {...tabA11y(tab.label, selected)}
          className={cn(
            'flex-1 items-center justify-center rounded-full px-2 py-2',
            selected && 'bg-white shadow-sm',
          )}
        >
          <Text
            numberOfLines={1}
            className={cn(
              'text-[13px] font-semibold',
              selected ? 'text-[#1f1f1f]' : 'text-muted-foreground',
            )}
          >
            {tab.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

export default DiscoverTabs;
