import React from 'react';
import { Pressable } from 'react-native';
import { Bookmark, Share2 } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { DetailTopBar } from '~/shared/ui/layout/DetailTopBar';
import HeaderOverflowMenu from './HeaderOverflowMenu';

type SaveAction = {
  isSaved: boolean;
  onPress: () => void;
};

function HeaderIconButton({
  label,
  onPress,
  children,
}: {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-9 w-9 items-center justify-center rounded-full active:opacity-80"
    >
      {children}
    </Pressable>
  );
}

type Props = {
  isOwner: boolean;
  showReport: boolean;
  canAddToWishList?: boolean;
  save?: SaveAction;
  onShare?: () => void;
  onBack: () => void;
  onEdit: (() => void) | undefined;
  onDelete: () => void;
  onReport: () => void;
  onAddToWishList?: (() => void) | undefined;
  onOpenMaps?: () => void;
  onOpenWebsite?: () => void;
};

function DetailHeader({
  isOwner,
  showReport,
  canAddToWishList = false,
  save,
  onShare,
  onBack,
  onEdit,
  onDelete,
  onReport,
  onAddToWishList,
  onOpenMaps,
  onOpenWebsite,
}: Props) {
  return (
    <DetailTopBar onBack={onBack}>
      {onShare ? (
        <HeaderIconButton label="Share" onPress={onShare}>
          <Share2 size={20} color={Theme.colors.foreground} />
        </HeaderIconButton>
      ) : null}
      {save ? (
        <HeaderIconButton
          label={save.isSaved ? 'Saved' : 'Save this recommendation'}
          onPress={save.onPress}
        >
          <Bookmark
            size={20}
            color={save.isSaved ? Theme.colors.primary : Theme.colors.foreground}
            fill={save.isSaved ? Theme.colors.primary : 'transparent'}
          />
        </HeaderIconButton>
      ) : null}
      <HeaderOverflowMenu
        isOwner={isOwner}
        showReport={showReport}
        canAddToWishList={canAddToWishList}
        onEdit={onEdit}
        onDelete={onDelete}
        onReport={onReport}
        onAddToWishList={onAddToWishList}
        onOpenMaps={onOpenMaps}
        onOpenWebsite={onOpenWebsite}
      />
    </DetailTopBar>
  );
}

export default DetailHeader;
