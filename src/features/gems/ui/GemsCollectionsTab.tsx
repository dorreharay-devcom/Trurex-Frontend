import React from 'react';
import { View } from 'react-native';
import CreateCollectionModal from '~/features/collections/ui/CreateCollectionModal';
import { GEMS_TAB, type GemsTab } from '~/features/gems/config/tabs';
import { useCreateCollectionModal } from '~/features/gems/hooks/useCreateCollectionModal';
import type { GemsCollectionsState } from '~/features/gems/hooks/useGemsCollections';
import type { GemsTabCounts } from '~/features/gems/lib/tabs';
import CollectionsGrid from '~/features/gems/ui/CollectionsGrid';
import GemsTopChrome from '~/features/gems/ui/GemsTopChrome';
import { TabScrollView } from '~/shared/ui/layout/TabScrollView';
import NewItemButton from '~/shared/ui/primitives/NewItemButton';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';

type Props = {
  counts: GemsTabCounts;
  onChangeTab: (tab: GemsTab) => void;
  collections: GemsCollectionsState;
  onOpenCollection?: (collectionId: string) => void;
};

function GemsCollectionsTab({ counts, onChangeTab, collections, onOpenCollection }: Props) {
  const createCollection = useCreateCollectionModal(onOpenCollection);

  return (
    <>
      <TabScrollView refresh={collections.refresh}>
        <GemsTopChrome activeTab={GEMS_TAB.collections} counts={counts} onChangeTab={onChangeTab}>
          <TabSearchRow
            value={collections.searchQuery}
            onChangeText={collections.setSearchQuery}
            placeholder="Search your collections..."
            trailingSlot={
              <NewItemButton accessibilityLabel="New collection" onPress={createCollection.open} />
            }
          />
        </GemsTopChrome>

        <View className="px-4">
          <CollectionsGrid
            collections={collections}
            onOpenCollection={onOpenCollection}
            onCreateCollection={createCollection.open}
          />
        </View>
      </TabScrollView>

      <CreateCollectionModal
        open={createCollection.isOpen}
        onClose={createCollection.close}
        onCreated={createCollection.onCreated}
      />
    </>
  );
}

export default GemsCollectionsTab;
