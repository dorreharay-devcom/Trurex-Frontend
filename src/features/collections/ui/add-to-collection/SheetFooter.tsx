import React from 'react';
import { View } from 'react-native';
import UncollectedActions from '~/features/collections/ui/add-to-collection/UncollectedActions';
import type { SavedRexActionsState } from '~/features/collections/hooks/add-to-collection/useSavedRexActions';
import { withWebContainer } from '~/shared/lib/ui/styles';

type Props = {
  saved: SavedRexActionsState;
};

function SheetFooter({ saved }: Props) {
  return (
    <View className="border-t border-border">
      <View style={withWebContainer({ paddingHorizontal: 16, paddingVertical: 8 })}>
        <UncollectedActions saved={saved} />
      </View>
    </View>
  );
}

export default SheetFooter;
