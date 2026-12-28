import React from 'react';
import { View } from 'react-native';
import { webContainerStyle } from '~/shared/lib/ui/styles';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

const FIELDS = [
  { labelWidth: 96, inputHeight: 44 },
  { labelWidth: 56, inputHeight: 48 },
  { labelWidth: 28, inputHeight: 80 },
  { labelWidth: 68, inputHeight: 44 },
];

const EditProfileSkeleton = () => (
  <View className="gap-6 px-4 pt-6" style={webContainerStyle}>
    <View className="items-center gap-3">
      <Skeleton className="h-24 w-24 rounded-2xl bg-border/40" />
      <Skeleton className="h-3 w-28 rounded-md bg-border/40" />
    </View>

    <View className="gap-4">
      {FIELDS.map(({ labelWidth, inputHeight }, index) => (
        <View key={index} className="gap-2">
          <Skeleton className="h-3 rounded-md bg-border/40" style={{ width: labelWidth }} />
          <Skeleton className="rounded-xl bg-border/40" style={{ height: inputHeight }} />
        </View>
      ))}
    </View>

    <View className="gap-2">
      <Skeleton className="h-3 w-20 rounded-md bg-border/40" />
      <Skeleton className="h-48 rounded-xl bg-border/40" />
    </View>
  </View>
);

export default EditProfileSkeleton;
