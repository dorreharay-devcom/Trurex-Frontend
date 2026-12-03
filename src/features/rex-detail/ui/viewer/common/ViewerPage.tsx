import React from 'react';
import { View } from 'react-native';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import type { ViewerPhoto } from '~/features/rex-detail/types/photoViewer';

type Props = {
  photo: ViewerPhoto;
  width: number;
  height: number;
  accessibilityLabel: string;
  onAspectRatio: (ratio: number) => void;
};

function ViewerPage({ photo, width, height, accessibilityLabel, onAspectRatio }: Props) {
  return (
    <View style={{ width, height }}>
      <SignedStorageImage
        bucket={REX_IMAGES_BUCKET}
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
