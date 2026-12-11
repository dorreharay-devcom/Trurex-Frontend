import React from 'react';
import { Text, View } from 'react-native';
import { Quote } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  note: string | null | undefined;
  hidden: boolean;
};

function SavedNote({ note, hidden }: Props) {
  if (!note || hidden) return null;

  return (
    <View className="mx-4 mb-4 flex-row items-start gap-2 rounded-lg border-l-4 border-primary bg-accent px-3 py-2">
      <Quote size={14} color={Theme.brand.colorDark} style={{ marginTop: 2 }} />
      <Text className="min-w-0 flex-1 break-words text-sm italic leading-snug text-foreground">
        &quot;{note}&quot;
      </Text>
    </View>
  );
}

export default SavedNote;
