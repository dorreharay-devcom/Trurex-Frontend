import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import type { CarouselVideo } from '~/features/rex-detail/hooks/useCarouselVideo';
import { Theme } from '~/shared/theme/Theme';
import { VideoBadge } from '~/shared/ui/media/VideoBadge';

const VIDEO_BADGE_PX = 52;

type Props = {
  video: CarouselVideo | null;
};

function VideoStatus({ video }: Props) {
  if (video?.failed) {
    return (
      <View className="absolute inset-0 items-center justify-center bg-black/50">
        <Text className="px-6 text-center text-sm text-white">
          This video couldn&apos;t be loaded. Try again later.
        </Text>
      </View>
    );
  }
  if (video) {
    return (
      <View className="absolute inset-0 items-center justify-center bg-black/30">
        <ActivityIndicator color={Theme.colors.white} />
      </View>
    );
  }
  return <VideoBadge size={VIDEO_BADGE_PX} />;
}

export default VideoStatus;
