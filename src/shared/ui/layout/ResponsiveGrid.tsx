import React, { useState, type ReactNode } from 'react';
import { View, useWindowDimensions } from 'react-native';

const GRID_GAP = 12;
const NARROW_BREAKPOINT = 700;
const PAGE_GUTTER = 32;

export function responsiveGridLayout(contentWidth: number) {
  const width = Math.max(Math.floor(contentWidth), 1);
  const numColumns = width < NARROW_BREAKPOINT ? 2 : 4;
  const cellWidth = Math.max(Math.floor(width / numColumns - GRID_GAP), 1);
  return { numColumns, cellWidth, gap: GRID_GAP };
}

type Props<T> = {
  items: readonly T[];
  keyOf: (item: T) => string;
  renderItem: (item: T, cellWidth: number) => ReactNode;
};

function ResponsiveGrid<T>({ items, keyOf, renderItem }: Props<T>) {
  const { width: windowWidth } = useWindowDimensions();
  const [width, setWidth] = useState(() => Math.max(windowWidth - PAGE_GUTTER, 1));
  const { numColumns, cellWidth, gap } = responsiveGridLayout(width);

  return (
    <View
      className="w-full"
      onLayout={(event) => setWidth(Math.max(Math.floor(event.nativeEvent.layout.width), 1))}
    >
      <View className="flex-row flex-wrap" style={{ marginHorizontal: -gap / 2 }}>
        {items.map((item) => (
          <View
            key={keyOf(item)}
            style={{ width: `${100 / numColumns}%`, paddingHorizontal: gap / 2, marginBottom: gap }}
          >
            {renderItem(item, cellWidth)}
          </View>
        ))}
      </View>
    </View>
  );
}

export default ResponsiveGrid;
