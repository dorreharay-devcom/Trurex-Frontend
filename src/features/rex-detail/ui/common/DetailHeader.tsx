import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ArrowLeft, Share2 } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';
import HeaderOverflowMenu from './HeaderOverflowMenu';

type Props = {
  isOwner: boolean;
  showReport: boolean;
  canAddToWishList?: boolean;
  onBack: () => void;
  onShare?: () => void;
  onEdit: (() => void) | undefined;
  onDelete: () => void;
  onReport: () => void;
  onAddToWishList?: (() => void) | undefined;
};

function DetailHeader({
  isOwner,
  showReport,
  canAddToWishList = false,
  onBack,
  onShare,
  onEdit,
  onDelete,
  onReport,
  onAddToWishList,
}: Props) {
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
        <View className="min-w-0 flex-1" />
        <View className="min-w-[60px] shrink-0 flex-row items-center justify-end gap-1">
          {onShare ? (
            <Pressable
              onPress={onShare}
              className="h-9 w-9 items-center justify-center rounded-full active:opacity-80"
              accessibilityRole="button"
              accessibilityLabel="Share recommendation"
            >
              <Share2 size={20} color={Theme.colors.foreground} />
            </Pressable>
          ) : null}
          <HeaderOverflowMenu
            isOwner={isOwner}
            showReport={showReport}
            canAddToWishList={canAddToWishList}
            onEdit={onEdit}
            onDelete={onDelete}
            onReport={onReport}
            onAddToWishList={onAddToWishList}
          />
        </View>
      </View>
    </View>
  );
}

export default DetailHeader;
