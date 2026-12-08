import React, { useState } from 'react';
import { Flag, Gift, Link2, MapPin, Pencil, Plus, Store, Trash2 } from 'lucide-react-native';
import ActionMenu, { MoreOptionsButton, type ActionMenuItem } from './ActionMenu';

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

function HeaderOverflowMenu(props: Props) {
  const [open, setOpen] = useState(false);
  const items = buildItems(props);
  if (items.length === 0) return null;

  return (
    <ActionMenu
      items={items}
      open={open}
      onOpenChange={setOpen}
      trigger={<MoreOptionsButton onPress={() => setOpen((v) => !v)} />}
    />
  );
}

export default HeaderOverflowMenu;
