import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import type { DeleteProfileCopy } from '~/features/profile/config/deleteProfile';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  deleteCopy: DeleteProfileCopy;
  blockedCount?: number;
  disabled?: boolean;
  onOpenBlockedUsers: () => void;
  onDeleteAccount: () => void;
};

function blockedCountLabel(count: number | undefined): string {
  if (count == null) return 'Manage people you have blocked';
  if (count === 0) return 'No one blocked';
  return `${count} blocked`;
}

const EditProfileDangerZone = ({
  deleteCopy,
  blockedCount,
  disabled,
  onOpenBlockedUsers,
  onDeleteAccount,
}: Props) => (
  <View className="gap-2">
    <View className="overflow-hidden rounded-xl border border-border bg-card">
      <TouchableOpacity
        onPress={onOpenBlockedUsers}
        activeOpacity={0.7}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Blocked users"
        className="flex-row items-center justify-between px-4 py-3.5 disabled:opacity-50"
      >
        <View className="min-w-0 flex-1 gap-0.5">
          <Text className="text-sm font-medium text-foreground">Blocked users</Text>
          <Text className="text-xs text-muted-foreground">{blockedCountLabel(blockedCount)}</Text>
        </View>
        <ChevronRight size={18} color={Theme.colors.muted} />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onDeleteAccount}
        activeOpacity={0.7}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={deleteCopy.action}
        className="border-t border-border px-4 py-3.5 disabled:opacity-50"
      >
        <Text className="text-sm font-medium text-destructive">{deleteCopy.action}</Text>
      </TouchableOpacity>
    </View>
    <Text className="px-1 text-xs text-muted-foreground">{deleteCopy.hint}</Text>
  </View>
);

export default EditProfileDangerZone;
