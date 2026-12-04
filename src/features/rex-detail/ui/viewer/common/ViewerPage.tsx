import React from 'react';
import { View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import type { ViewerPhoto } from '~/features/rex-detail/types/photoViewer';

type Props = {
  bucket: string;
  photo: ViewerPhoto;
  width: number;
  top: number;
  height: number;
  accessibilityLabel: string;
  onAspectRatio: (ratio: number) => void;
};

function ViewerPage({
  bucket,
  photo,
  width,
  top,
  height,
  accessibilityLabel,
  onAspectRatio,
}: Props) {
  return (
    <View style={{ width, height, marginTop: top }}>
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
    </View>
  );
}

export default ViewerPage;
