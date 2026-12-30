import React, { type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Download, Share2 } from 'lucide-react-native';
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
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { Theme } from '~/shared/theme/Theme';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { Button, ButtonVariant } from '~/shared/ui/primitives/Button';

const ACTION_ICON_SIZE = 16;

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
  avatarRefreshKey?: number;
  onClose: () => void;
};

function ProfileShareSheetBody({ profile, tier, avatarRefreshKey, onClose }: BodyProps) {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const avatar = useShareCardAvatar(profile.avatarUrl, avatarRefreshKey);
  const card = useProfileShareCard(profile);
  const actionsDisabled = !avatar.ready || card.saving || card.sharing;

  return (
    <View className="min-h-0 flex-1">
      <DetailTopBar onBack={onClose} title="Share profile" />
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="grow items-center justify-center gap-4 px-5 py-6"
      >
        <Text className="font-hk-semibold text-[11px] uppercase tracking-[1.5px] text-muted-foreground">
          The good word, on the go
        </Text>
        <ShareCardFrame width={shareCardPreviewWidth(window, insets)}>
          <ProfileShareCard
            ref={card.cardRef}
            profile={profile}
            tier={tier}
            avatar={avatar}
            linkLabel={card.linkLabel}
          />
        </ShareCardFrame>
      </ScrollView>
      <View className="flex-row gap-3 border-t border-border px-5 py-3" style={webContainerStyle}>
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

type Props = Omit<BodyProps, 'onClose'> & { open: boolean; onClose: () => void };

function ProfileShareSheet({ open, profile, tier, avatarRefreshKey, onClose }: Props) {
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: open,
    windowHeight,
    onClose,
  });

  return (
    <OverlayModal visible={open} onRequestClose={handleClose} contentTranslateY={sheetTranslateY}>
      {open ? (
        <ProfileShareSheetBody
          profile={profile}
          tier={tier}
          avatarRefreshKey={avatarRefreshKey}
          onClose={handleClose}
        />
      ) : null}
    </OverlayModal>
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
