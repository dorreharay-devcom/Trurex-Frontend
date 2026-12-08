import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import type { ViewerPhoto } from '~/features/rex-detail/types/photoViewer';

type Props = {
  bucket: string;
  photo: ViewerPhoto;
  width: number;
  top: number;
  height: number;
  zoomStyle?: ViewStyle;
  accessibilityLabel: string;
  onAspectRatio: (ratio: number) => void;
};

function ViewerPage({
  bucket,
  photo,
  width,
  top,
  height,
  zoomStyle,
  accessibilityLabel,
  onAspectRatio,
}: Props) {
  return (
    <View className="overflow-hidden" style={{ width, height, marginTop: top }}>
      <Animated.View style={[styles.fill, zoomStyle]}>
        <SignedStorageImage
          bucket={bucket}
          storagePath={photo.storagePath}
          remoteUri={photo.remoteUri}
          className="h-full w-full bg-transparent"
          contentFit="contain"
          priority="high"
          accessibilityLabel={accessibilityLabel}
          onLoad={(e) => onAspectRatio(e.source.width / e.source.height)}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
});

export default ViewerPage;
