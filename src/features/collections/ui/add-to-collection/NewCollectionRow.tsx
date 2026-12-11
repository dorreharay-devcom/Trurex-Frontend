import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import NewCollectionForm from '~/features/collections/ui/add-to-collection/NewCollectionForm';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  open: boolean;
  creating: boolean;
  onCreateAndAdd: (name: string) => void;
};

function NewCollectionRow({ open, creating, onCreateAndAdd }: Props) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    if (!open) return;
    setEditing(false);
    setName('');
  }, [open]);

  if (editing) {
    return (
      <View className="p-3">
        <NewCollectionForm
          name={name}
          creating={creating}
          onChangeName={setName}
          onSubmit={() => onCreateAndAdd(name)}
        />
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => setEditing(true)}
      activeOpacity={0.7}
      accessibilityRole="button"
      className="w-full flex-row items-center gap-3 rounded-xl p-3"
    >
      <View className="h-10 w-10 items-center justify-center rounded-lg border border-dashed border-muted">
        <Plus size={18} color={Theme.colors.secondaryText} />
      </View>
      <Text className="text-sm font-semibold text-foreground">New collection</Text>
    </TouchableOpacity>
  );
}

export default NewCollectionRow;
