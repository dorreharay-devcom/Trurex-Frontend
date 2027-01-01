import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  type AccessibilityProps,
  type ViewStyle,
} from 'react-native';
import { USER_AVATARS_BUCKET } from '~/shared/config/app';
import SignedStorageImage from '~/shared/ui/media/SignedStorageImage';
import RexPhotoViewer from '~/shared/ui/media/viewer/RexPhotoViewer';
import { avatarImageTransform } from '~/shared/lib/media/imageTransform';
import { Theme } from '~/shared/theme/Theme';
import type { RexScoreTier } from '~/features/rex-score/types/rexScoreTier';

const AVATAR_SIZE = 88;
const PROFILE_AVATAR_TRANSFORM = avatarImageTransform(AVATAR_SIZE);
const VIEWER_LABEL = 'Profile photo';

type AvatarAction = 'edit' | 'view' | 'none';

const ACTION_A11Y: Record<AvatarAction, AccessibilityProps> = {
  edit: { accessibilityRole: 'button', accessibilityLabel: 'Change profile photo' },
  view: {
    accessibilityRole: 'imagebutton',
    accessibilityLabel: 'View profile photo',
    accessibilityHint: 'Opens the photo full screen',
  },
  none: {},
};

type Props = {
  displayName: string;
  avatarUrl?: string | null;
  editable: boolean;
  uploading: boolean;
  avatarRefreshKey?: number;
  onEdit?: () => void;
  tier?: RexScoreTier | null;
  isTopTier?: boolean;
};

function avatarAction(editable: boolean, avatarUrl: string | null | undefined): AvatarAction {
  if (editable) return 'edit';
  return avatarUrl ? 'view' : 'none';
}

function tierRingStyle(tier: RexScoreTier | null | undefined, isTopTier: boolean): ViewStyle {
  if (!tier) return { backgroundColor: Theme.colors.border };
  return {
    backgroundColor: tier.badge_background,
    shadowColor: tier.glow_color,
    shadowOpacity: 0.9,
    shadowRadius: isTopTier ? 12 : 6,
    shadowOffset: { width: 0, height: 0 },
    elevation: isTopTier ? 6 : 3,
  };
}

const ProfileHeaderAvatar = ({
  displayName,
  avatarUrl,
  editable,
  uploading,
  avatarRefreshKey,
  onEdit,
  tier,
  isTopTier = false,
}: Props) => {
  const [viewerOpen, setViewerOpen] = useState(false);
  const initial = displayName.charAt(0).toUpperCase() || '?';
  const action = avatarAction(editable, avatarUrl);
  const onPress: Record<AvatarAction, (() => void) | undefined> = {
    edit: onEdit,
    view: () => setViewerOpen(true),
    none: undefined,
  };

  return (
    <>
      <TouchableOpacity
        onPress={onPress[action]}
        activeOpacity={0.8}
        disabled={action === 'none' || (action === 'edit' && uploading)}
        {...ACTION_A11Y[action]}
      >
        <View style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}>
          <View
            className="h-full w-full rounded-full p-[3px]"
            style={tierRingStyle(tier, isTopTier)}
          >
            <View className="h-full w-full overflow-hidden rounded-full border-2 border-card bg-muted">
              {avatarUrl ? (
                <SignedStorageImage
                  bucket={USER_AVATARS_BUCKET}
                  storagePath={avatarUrl}
                  className="absolute inset-0"
                  cacheVersion={avatarRefreshKey}
                  imageTransform={PROFILE_AVATAR_TRANSFORM}
                  recyclingKey={`${avatarUrl}:${avatarRefreshKey ?? 0}`}
                  priority="low"
                />
              ) : (
                <View className="flex-1 items-center justify-center">
                  <Text className="text-3xl font-bold text-muted-foreground">{initial}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
      {viewerOpen && avatarUrl ? (
        <RexPhotoViewer
          photos={[{ storagePath: avatarUrl }]}
          initialIndex={0}
          accessibilityLabelBase={VIEWER_LABEL}
          bucket={USER_AVATARS_BUCKET}
          onClose={() => setViewerOpen(false)}
        />
      ) : null}
    </>
  );
};

export default ProfileHeaderAvatar;
