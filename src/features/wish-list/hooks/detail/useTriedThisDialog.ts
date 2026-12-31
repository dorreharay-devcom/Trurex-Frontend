import { useCallback, useState } from 'react';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import type { WishListItemRow } from '~/features/wish-list/api/types';
import { useTriedThis } from '~/features/wish-list/hooks/detail/useTriedThis';

export function useTriedThisDialog(onNavigateToCreateRex: (source: AddYourOwnRecSource) => void) {
  const [target, setTarget] = useState<WishListItemRow | null>(null);
  const triedThis = useTriedThis({
    item: target,
    onNavigateToCreateRex,
    onDeleted: () => setTarget(null),
  });
  const { open } = triedThis;

  const start = useCallback(
    (item: WishListItemRow) => {
      setTarget(item);
      open();
    },
    [open],
  );

  return { ...triedThis, start };
}
