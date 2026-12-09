import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { REX_VIDEOS_BUCKET } from '~/shared/config/app';
import { useSignedStorageUrl } from '~/shared/hooks/useSignedStorageUrl';
import { Theme } from '~/shared/theme/Theme';

type PlaybackProps = {
  uri: string;
  accessibilityLabel: string;
};

function VideoPlayback({ uri, accessibilityLabel }: PlaybackProps) {
  const player = useVideoPlayer(uri, (instance) => {
    instance.play();
  });

  return (
    <VideoView
      player={player}
      style={styles.fill}
      contentFit="contain"
      nativeControls
      accessibilityLabel={accessibilityLabel}
    />
  );
}

type Props = {
  path: string;
  accessibilityLabel: string;
};

function InlineVideoPlayer({ path, accessibilityLabel }: Props) {
  const { uri, loading } = useSignedStorageUrl(REX_VIDEOS_BUCKET, path);

  if (uri) return <VideoPlayback uri={uri} accessibilityLabel={accessibilityLabel} />;
  return (
    <View className="h-full w-full items-center justify-center bg-black">
      {loading ? (
        <ActivityIndicator color={Theme.colors.white} />
      ) : (
        <Text className="px-6 text-center text-sm text-white/80">
          This video couldn&apos;t be loaded. Try again later.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%', backgroundColor: Theme.colors.black },
});

export default InlineVideoPlayer;
