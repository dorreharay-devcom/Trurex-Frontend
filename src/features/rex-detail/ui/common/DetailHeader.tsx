import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ArrowLeft, Bookmark, Share2 } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';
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
      hitSlop={isWeb ? 8 : undefined}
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
  onAddYourOwn?: () => void;
  onOpenBusinessPage?: () => void;
  onOpenMaps?: () => void;
  onOpenWebsite?: () => void;
};

export function DetailTopBar({
  onBack,
  title,
  children,
}: {
  onBack: () => void;
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <View
      className="sticky top-0 z-10 border-b border-border bg-card/95 px-4 py-4 backdrop-blur sm:px-6"
      style={!isWeb ? { position: 'relative', zIndex: 50, elevation: 50 } : undefined}
    >
      <View className="flex-row items-center">
        <View className="w-[60px] items-start justify-center">
          <Pressable
            onPress={onBack}
            className="flex-row items-center gap-1.5 rounded-lg py-0.5 active:opacity-80"
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <ArrowLeft size={20} color={Theme.colors.secondaryText} />
            <Text className="text-sm font-medium text-foreground">Back</Text>
          </Pressable>
        </View>
        <View className="min-w-0 flex-1 items-center">
          {title ? (
            <Text className="text-base font-semibold text-foreground" numberOfLines={1}>
              {title}
            </Text>
          ) : null}
        </View>
        <View className="min-w-[60px] shrink-0 flex-row items-center justify-end gap-1">
          {children}
        </View>
      </View>
    </View>
  );
}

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
  onAddYourOwn,
  onOpenBusinessPage,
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
        onAddYourOwn={onAddYourOwn}
        onOpenBusinessPage={onOpenBusinessPage}
        onOpenMaps={onOpenMaps}
        onOpenWebsite={onOpenWebsite}
      />
    </DetailTopBar>
  );
}

export default DetailHeader;
