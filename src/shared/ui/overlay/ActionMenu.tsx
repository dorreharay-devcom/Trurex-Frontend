import React, { useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';
import { useCompactLayout } from '~/shared/hooks/useCompactLayout';
import { cn } from '~/shared/lib/ui/styles';
import { MoreVertical } from '~/shared/ui/icons';
import BottomSheet from '~/shared/ui/overlay/BottomSheet';

export type ActionMenuItem = {
  key: string;
  icon: LucideIcon;
  label: string;
  destructive?: boolean;
  onPress: () => void;
};

type Props = {
  items: ActionMenuItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: ReactNode;
  title?: string;
};

export function MoreOptionsButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="More options"
      className="h-9 w-9 items-center justify-center rounded-full active:opacity-80"
    >
      <MoreVertical size={20} color={Theme.colors.foreground} />
    </Pressable>
  );
}

const itemColor = (item: ActionMenuItem) =>
  item.destructive ? Theme.colors.destructive : Theme.colors.foreground;

function WebDropdownMenu({ items, open, onOpenChange, trigger }: Props) {
  return (
    <View className="relative">
      {trigger}

      {open ? (
        <>
          <Pressable
            onPress={() => onOpenChange(false)}
            style={[StyleSheet.absoluteFill, { zIndex: 10 }]}
          />
          <View
            className="absolute right-0 top-full z-20 mt-1 rounded-lg border border-border bg-card p-1 shadow-sm"
            style={{ elevation: 3 }}
          >
            {items.map((item) => (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.7}
                onPress={() => {
                  onOpenChange(false);
                  item.onPress();
                }}
                className="flex-row items-center gap-2 rounded-md px-2.5 py-2.5 hover:bg-zinc-100"
              >
                <item.icon size={14} color={itemColor(item)} />
                <Text
                  numberOfLines={1}
                  className={cn(
                    'text-sm',
                    item.destructive ? 'text-destructive' : 'text-foreground',
                  )}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

function SheetMenu({ items, open, onOpenChange, trigger, title = 'Actions' }: Props) {
  const pendingItemRef = useRef<ActionMenuItem | null>(null);

  const handleSelect = (item: ActionMenuItem) => {
    pendingItemRef.current = item;
    onOpenChange(false);
  };

  const handleClosed = () => {
    const item = pendingItemRef.current;
    pendingItemRef.current = null;
    item?.onPress();
  };

  return (
    <View>
      {trigger}

      <BottomSheet open={open} onClose={() => onOpenChange(false)} onClosed={handleClosed}>
        <View className={cn(isWeb ? 'pb-3 pt-4' : '-mt-1 pb-8')}>
          <Text className="px-5 pb-3 text-base font-semibold text-foreground" numberOfLines={1}>
            {title}
          </Text>
          <View className="h-px bg-border" />
          {items.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => handleSelect(item)}
              className="flex-row items-center gap-3 px-5 py-3 active:bg-muted/40"
            >
              <item.icon size={20} color={itemColor(item)} />
              <Text
                className={cn(
                  'text-base',
                  item.destructive ? 'text-destructive' : 'text-foreground',
                )}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
}

function ActionMenu(props: Props) {
  const compact = useCompactLayout();
  return isWeb && !compact ? <WebDropdownMenu {...props} /> : <SheetMenu {...props} />;
}

export default ActionMenu;
