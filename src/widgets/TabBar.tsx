import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sparkles, Gem, Orbit, MapPinned, UserCircle2 } from 'lucide-react-native';
import { TAB, type Tab } from '~/shared/config/mainTabs';
import { Theme } from '~/shared/theme/Theme';
import { useCompactLayout } from '~/shared/hooks/useCompactLayout';
import { cn } from '~/shared/lib/ui/styles';

const NAV_ITEMS: {
  id: Tab;
  label: string;
  Icon: React.ComponentType<{ size: number; color: string; strokeWidth?: number }>;
}[] = [
  { id: TAB.discover, label: 'Discover', Icon: Sparkles },
  { id: TAB.faves, label: 'Gems', Icon: Gem },
  { id: TAB.circles, label: 'Circles', Icon: Orbit },
  { id: TAB.map, label: 'Map', Icon: MapPinned },
  { id: TAB.profile, label: 'Profile', Icon: UserCircle2 },
];

const BOTTOM_BAR_MIN_PADDING = 8;

type Props = {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
};

function BottomTabBar({ currentTab, onTabChange }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      className="flex-row border-t border-border bg-card px-2 pt-1.5"
      style={{ paddingBottom: Math.max(insets.bottom, BOTTOM_BAR_MIN_PADDING) }}
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const active = currentTab === id;
        return (
          <TouchableOpacity
            key={id}
            onPress={() => onTabChange(id)}
            activeOpacity={0.7}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: active }}
            className="flex-1 items-center gap-0.5 py-1"
          >
            <View
              className={cn(
                'h-8 w-14 items-center justify-center rounded-full',
                active && 'bg-accent',
              )}
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.25 : 2}
                color={active ? Theme.colors.foreground : Theme.colors.muted}
              />
            </View>
            <Text
              className={cn(
                'text-[11px]',
                active ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground',
              )}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function TopTabBar({ currentTab, onTabChange }: Props) {
  return (
    <View className="border-b border-border bg-card">
      <View className="w-full flex-row px-4 sm:px-6 lg:px-8">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = currentTab === id;
          return (
            <TouchableOpacity
              key={id}
              onPress={() => onTabChange(id)}
              activeOpacity={0.7}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              className={cn(
                'flex-row items-center gap-2 border-b-2 px-5 py-3',
                active ? 'border-primary' : 'border-transparent',
              )}
            >
              <Icon size={16} color={active ? Theme.colors.foreground : Theme.colors.muted} />
              <Text
                className={cn('text-sm', active ? 'font-medium text-foreground' : 'text-muted')}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const TabBar = (props: Props) =>
  useCompactLayout() ? <BottomTabBar {...props} /> : <TopTabBar {...props} />;

export default TabBar;
