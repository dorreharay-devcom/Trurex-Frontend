import React, { useState, type ReactNode } from 'react';
import { View, useWindowDimensions } from 'react-native';
import ProfileGridCell, { profileGridLayout } from '~/features/profile/ui/ProfileGridCell';

type Props<T> = {
  items: readonly T[];
  keyOf: (item: T) => string;
  renderItem: (item: T, cellWidth: number) => ReactNode;
};

function ProfileItemsGrid<T>({ items, keyOf, renderItem }: Props<T>) {
  const { width: windowWidth } = useWindowDimensions();
  const [width, setWidth] = useState(() => Math.max(windowWidth - 32, 1));
  const { numColumns, cellWidth, gap } = profileGridLayout(width);

  return (
    <View
      className="w-full"
      onLayout={(event) => setWidth(Math.max(Math.floor(event.nativeEvent.layout.width), 1))}
    >
      <View className="flex-row flex-wrap" style={{ marginHorizontal: -gap / 2 }}>
        {items.map((item) => (
          <ProfileGridCell key={keyOf(item)} numColumns={numColumns} gap={gap}>
            {renderItem(item, cellWidth)}
          </ProfileGridCell>
        ))}
      </View>
    </View>
  );
}

export default ProfileItemsGrid;
