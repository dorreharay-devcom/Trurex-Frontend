import React from 'react';
import { Pressable, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import type { CarouselVideo } from '~/shared/hooks/useCarouselVideo';
import { Theme } from '~/shared/theme/Theme';
import { Maximize, Volume2, VolumeX } from '~/shared/ui/icons';
import { VideoBadge } from '~/shared/ui/media/VideoBadge';

const PAUSED_BADGE_PX = 52;

type ControlButtonProps = {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
};

function ControlButton({ icon: Icon, label, onPress }: ControlButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      className="h-8 w-8 items-center justify-center rounded-full bg-black/55 active:bg-black/70"
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Icon size={16} color={Theme.colors.white} />
    </Pressable>
  );
}

type Props = {
  video: CarouselVideo;
};

function CarouselVideoControls({ video }: Props) {
  return (
    <View pointerEvents="box-none" className="absolute inset-0 z-[12]">
      {video.isPlaying ? null : <VideoBadge size={PAUSED_BADGE_PX} />}
      <View pointerEvents="box-none" className="absolute bottom-2.5 right-2.5 flex-row gap-2">
        <ControlButton
          icon={video.muted ? VolumeX : Volume2}
          label={video.muted ? 'Unmute video' : 'Mute video'}
          onPress={video.toggleMuted}
        />
        <ControlButton icon={Maximize} label="Play full screen" onPress={video.enterFullscreen} />
      </View>
    </View>
  );
}

export default CarouselVideoControls;
