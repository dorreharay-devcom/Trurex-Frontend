import React, { useState } from 'react';
import { Pressable } from 'react-native';
import {
  Flag,
  Gift,
  Link2,
  MapPin,
  MoreVertical,
  Pencil,
  Plus,
  Store,
  Trash2,
} from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';
import ActionMenu, { type ActionMenuItem } from './ActionMenu';

type Props = {
  isOwner: boolean;
  showReport: boolean;
  canAddToWishList: boolean;
  onEdit: (() => void) | undefined;
  onDelete: () => void;
  onReport: () => void;
  onAddToWishList: (() => void) | undefined;
  onAddYourOwn?: () => void;
  onOpenBusinessPage?: () => void;
  onOpenMaps?: () => void;
  onOpenWebsite?: () => void;
};

function buildItems({
  isOwner,
  showReport,
  canAddToWishList,
  onEdit,
  onDelete,
  onReport,
  onAddToWishList,
  onAddYourOwn,
  onOpenBusinessPage,
  onOpenMaps,
  onOpenWebsite,
}: Props): ActionMenuItem[] {
  const items: ActionMenuItem[] = [];
  if (onAddYourOwn) {
    items.push({
      key: 'add-your-own',
      icon: Plus,
      label: 'Add your own rex for this place',
      onPress: onAddYourOwn,
    });
  }
  if (onOpenBusinessPage) {
    items.push({
      key: 'business-page',
      icon: Store,
      label: 'View business page',
      onPress: onOpenBusinessPage,
    });
  }
  if (onOpenMaps) {
    items.push({ key: 'maps', icon: MapPin, label: 'Open in Maps', onPress: onOpenMaps });
  }
  if (onOpenWebsite) {
    items.push({ key: 'website', icon: Link2, label: 'Visit website', onPress: onOpenWebsite });
  }
  if (canAddToWishList && onAddToWishList) {
    items.push({
      key: 'wish-list',
      icon: Gift,
      label: 'Add to my Wishlist',
      onPress: onAddToWishList,
    });
  }
  if (isOwner) {
    if (onEdit) items.push({ key: 'edit', icon: Pencil, label: 'Edit', onPress: onEdit });
    items.push({
      key: 'delete',
      icon: Trash2,
      label: 'Delete',
      destructive: true,
      onPress: onDelete,
    });
  }
  if (showReport) {
    items.push({
      key: 'report',
      icon: Flag,
      label: 'Report',
      destructive: true,
      onPress: onReport,
    });
  }
  return items;
}

function TriggerButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={isWeb ? 8 : undefined}
      accessibilityRole="button"
      accessibilityLabel="More options"
      className="h-9 w-9 items-center justify-center rounded-full active:opacity-80"
    >
      <MoreVertical size={20} color={Theme.colors.foreground} />
    </Pressable>
  );
}

function HeaderOverflowMenu(props: Props) {
  const [open, setOpen] = useState(false);
  const items = buildItems(props);
  if (items.length === 0) return null;

  return (
    <ActionMenu
      items={items}
      open={open}
      onOpenChange={setOpen}
      trigger={<TriggerButton onPress={() => setOpen((v) => !v)} />}
    />
  );
}

export default HeaderOverflowMenu;
