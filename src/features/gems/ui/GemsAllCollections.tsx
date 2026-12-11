import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useGemsData } from '~/features/gems/hooks/useGemsData';
import CollectionsGrid from '~/features/gems/ui/CollectionsGrid';
import TabSearchRow from '~/shared/ui/primitives/TabSearchRow';
import { webContainerStyle } from '~/shared/lib/ui/styles';

type Props = {
  onOpenCollection: (collectionId: string) => void;
  onCreateCollection: () => void;
};

function GemsAllCollections({ onOpenCollection, onCreateCollection }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const { collections } = useGemsData(searchQuery);

  return (
    <ScrollView
      className="min-h-0 flex-1"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={webContainerStyle}
      contentContainerClassName="gap-4 px-4 pb-16 pt-4"
    >
      <TabSearchRow
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search your collections..."
      />
      <View>
        <CollectionsGrid
          collections={collections}
          onOpenCollection={onOpenCollection}
          onCreateCollection={onCreateCollection}
        />
      </View>
    </ScrollView>
  );
}

export default GemsAllCollections;
