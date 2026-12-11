import React from 'react';
import { Text, View } from 'react-native';
import { Lock, Users } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  privateRex: boolean;
  hasCircles: boolean;
  sharingLabel: string;
};

function sharingText({ privateRex, hasCircles, sharingLabel }: Props): string {
  if (privateRex) return 'Only you can see this';
  if (!hasCircles) return 'Not shared with any circle yet';
  return `Sharing with ${sharingLabel}`;
}

function ConfirmSharingLine(props: Props) {
  const Icon = props.privateRex ? Lock : Users;
  return (
    <View className="flex-row items-center justify-center gap-1.5 px-4">
      <Icon size={14} color={Theme.colors.secondaryText} />
      <Text className="text-center text-sm text-muted-foreground">{sharingText(props)}</Text>
    </View>
  );
}

export default ConfirmSharingLine;
