import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Download, Share2, X } from 'lucide-react-native';
import { useProfileShareCard } from '~/features/profile/hooks/share/useProfileShareCard';
import { useShareCardAvatar } from '~/features/profile/hooks/share/useShareCardAvatar';
import {
  SHARE_CARD_SIZE,
  shareCardPreviewHeight,
  shareCardPreviewWidth,
  shareCardScale,
} from '~/features/profile/lib/shareCard';
import type { ProfileData } from '~/features/profile/types/profile';
import ProfileShareCard from '~/features/profile/ui/share/ProfileShareCard';
import type { RexScoreTier } from '~/features/rex-score/types/rexScoreTier';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import { Theme } from '~/shared/theme/Theme';
import BottomSheet from '~/shared/ui/overlay/BottomSheet';
import { Button, ButtonVariant } from '~/shared/ui/primitives/Button';

const ACTION_ICON_SIZE = 16;
const MIN_BOTTOM_PADDING = 16;

function ShareCardFrame({ width, children }: { width: number; children: ReactNode }) {
  return (
    <View
      className="overflow-hidden rounded-2xl"
      style={{ width, height: shareCardPreviewHeight(width) }}
    >
      <View style={[styles.scaledCard, { transform: [{ scale: shareCardScale(width) }] }]}>
        {children}
      </View>
    </View>
  );
}

type BodyProps = {
  profile: ProfileData;
  tier: RexScoreTier | null;
  onClose: () => void;
};

function ProfileShareSheetBody({ profile, tier, onClose }: BodyProps) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const avatar = useShareCardAvatar(profile.avatarUrl);
  const card = useProfileShareCard(profile);
  const actionsDisabled = !avatar.ready || card.saving || card.sharing;

  return (
    <View
      className={cn('px-5', isWeb && 'pt-5')}
      style={{ paddingBottom: Math.max(insets.bottom, MIN_BOTTOM_PADDING) }}
    >
      <View className="flex-row items-start gap-3">
        <View className="min-w-0 flex-1">
          <Text className="font-hk-semibold text-[11px] uppercase tracking-[1.5px] text-muted-foreground">
            The good word, on the go
          </Text>
          <Text className="mt-1 font-hk-medium text-2xl text-foreground">Share your profile</Text>
        </View>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={8}
          className="-mr-1.5 rounded-lg p-1.5 active:bg-muted/30"
        >
          <X size={20} color={Theme.colors.foreground} />
        </Pressable>
      </View>

      <View className="mt-4 items-center rounded-2xl bg-background py-5">
        <ShareCardFrame width={shareCardPreviewWidth(window, insets)}>
          <ProfileShareCard
            ref={card.cardRef}
            profile={profile}
            tier={tier}
            avatar={avatar}
            linkLabel={card.linkLabel}
          />
        </ShareCardFrame>
      </View>

      <View className="mt-4 flex-row gap-3">
        <Button
          variant={ButtonVariant.Outline}
          title="Save image"
          icon={<Download size={ACTION_ICON_SIZE} color={Theme.colors.foreground} />}
          loading={card.saving}
          disabled={actionsDisabled}
          onPress={card.save}
          className="flex-1"
        />
        <Button
          variant={ButtonVariant.Primary}
          title="Share"
          icon={<Share2 size={ACTION_ICON_SIZE} color={Theme.colors.primaryForeground} />}
          loading={card.sharing}
          disabled={actionsDisabled}
          onPress={card.share}
          className="flex-1"
        />
      </View>
    </View>
  );
}

type Props = BodyProps & { open: boolean };

function ProfileShareSheet({ open, profile, tier, onClose }: Props) {
  return (
    <BottomSheet open={open} onClose={onClose}>
      <ProfileShareSheetBody profile={profile} tier={tier} onClose={onClose} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  scaledCard: {
    width: SHARE_CARD_SIZE.width,
    height: SHARE_CARD_SIZE.height,
    transformOrigin: 'top left',
  },
});

export default ProfileShareSheet;
