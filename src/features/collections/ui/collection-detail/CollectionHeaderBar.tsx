import React from 'react';
import { BookmarkMinus, BookmarkPlus, Pencil, Share2, Trash2 } from 'lucide-react-native';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import ActionMenu, {
  MoreOptionsButton,
  type ActionMenuItem,
} from '~/features/rex-detail/ui/common/ActionMenu';
import type { CollectionActionsState } from '~/features/collections/hooks/collection-detail/useCollectionActions';

type Props = {
  isMyCollection: boolean;
  actions: CollectionActionsState;
  onBack: () => void;
};

function buildItems(isMyCollection: boolean, actions: CollectionActionsState): ActionMenuItem[] {
  const share: ActionMenuItem = {
    key: 'share',
    icon: Share2,
    label: 'Share collection',
    onPress: () => void actions.shareCollection(),
  };
  if (isMyCollection) {
    return [
      {
        key: 'edit',
        icon: Pencil,
        label: 'Edit details',
        onPress: () => actions.setShowEdit(true),
      },
      share,
      {
        key: 'delete',
        icon: Trash2,
        label: 'Delete collection',
        destructive: true,
        onPress: () => actions.setShowDeleteConfirm(true),
      },
    ];
  }
  return [
    share,
    {
      key: 'save',
      icon: actions.isSaved ? BookmarkMinus : BookmarkPlus,
      label: actions.isSaved ? 'Remove from saved' : 'Save to my collections',
      destructive: actions.isSaved,
      onPress: actions.toggleSaved,
    },
  ];
}

function CollectionHeaderBar({ isMyCollection, actions, onBack }: Props) {
  return (
    <DetailTopBar onBack={onBack}>
      <ActionMenu
        items={buildItems(isMyCollection, actions)}
        open={actions.showMenu}
        onOpenChange={actions.setShowMenu}
        trigger={<MoreOptionsButton onPress={() => actions.setShowMenu(!actions.showMenu)} />}
      />
    </DetailTopBar>
  );
}

export default CollectionHeaderBar;
