import React, { useCallback, useState } from 'react';
import { LayoutChangeEvent, Platform, View, type ViewStyle } from 'react-native';

const FALLBACK_TOP_INSET = 124;
const Z = 25;

const pinnedTo = (edge: 'top' | 'bottom') =>
  Platform.select({
    web: {
      position: 'fixed',
      [edge]: 0,
      left: 0,
      right: 0,
      width: '100%',
      zIndex: Z,
    },
    default: {
      position: 'absolute',
      [edge]: 0,
      left: 0,
      right: 0,
      zIndex: Z,
      elevation: Z,
    },
  }) as ViewStyle;

const topChromeStyle = pinnedTo('top');
const bottomChromeStyle = pinnedTo('bottom');

type Props = {
  topChrome: React.ReactNode;
  bottomChrome?: React.ReactNode;
  children: React.ReactNode;
};

export function StickyChromeLayout({ topChrome, bottomChrome, children }: Props) {
  const [topInset, setTopInset] = useState(FALLBACK_TOP_INSET);
  const [bottomInset, setBottomInset] = useState(0);
  const onTopLayout = useCallback((e: LayoutChangeEvent) => {
    const h = e.nativeEvent.layout.height;
    if (h > 0) setTopInset(h);
  }, []);
  const onBottomLayout = useCallback((e: LayoutChangeEvent) => {
    setBottomInset(e.nativeEvent.layout.height);
  }, []);
  return (
    <View className="min-h-0 flex-1 overflow-hidden bg-background">
      <View onLayout={onTopLayout} className="bg-background" style={topChromeStyle}>
        {topChrome}
      </View>
      <View
        className="min-h-0 flex-1 bg-background"
        style={{
          flex: 1,
          minHeight: 0,
          paddingTop: topInset,
          paddingBottom: bottomChrome ? bottomInset : 0,
        }}
      >
        <View className="relative min-h-0 flex-1">{children}</View>
      </View>
      {bottomChrome ? (
        <View onLayout={onBottomLayout} style={bottomChromeStyle}>
          {bottomChrome}
        </View>
      ) : null}
    </View>
  );
}
