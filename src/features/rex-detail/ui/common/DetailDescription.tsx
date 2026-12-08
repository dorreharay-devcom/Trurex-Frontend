import React from 'react';
import { Text } from 'react-native';

function DetailDescription({ text }: { text: string | undefined | null }) {
  if (!text) return null;
  return <Text className="text-base leading-relaxed text-foreground/90">{text}</Text>;
}

export default DetailDescription;
