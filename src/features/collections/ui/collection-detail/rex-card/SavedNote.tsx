import React from 'react';
import { Text, View } from 'react-native';

type Props = {
  note: string | null | undefined;
  hidden: boolean;
};

function SavedNote({ note, hidden }: Props) {
  if (!note || hidden) return null;

  return (
    <View className="mx-3 mb-3 border-l-2 border-primary pl-3">
      <Text className="text-sm italic leading-snug text-foreground/80">{note}</Text>
    </View>
  );
}

export default SavedNote;
