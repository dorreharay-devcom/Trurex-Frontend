import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { Theme } from '~/shared/theme/Theme';
import type { SavedRexActionsState } from '~/features/collections/hooks/add-to-collection/useSavedRexActions';
import { cn } from '~/shared/lib/ui/styles';

type ActionLinkProps = {
  label: string;
  busy: boolean;
  destructive?: boolean;
  onPress: () => void;
};

function ActionLink({ label, busy, destructive = false, onPress }: ActionLinkProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={busy}
      accessibilityRole="button"
      className="items-center py-2"
    >
      {busy ? (
        <ActivityIndicator
          size="small"
          color={destructive ? Theme.colors.destructive : Theme.colors.foreground}
        />
      ) : (
        <Text
          className={cn(
            'text-sm font-semibold',
            destructive ? 'text-destructive' : 'text-accent-foreground',
          )}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

function UncollectedActions({ saved }: { saved: SavedRexActionsState }) {
  if (saved.isRexSaved) {
    return (
      <ActionLink
        label="Remove from saved"
        busy={saved.removing}
        destructive
        onPress={() => void saved.removeFromUncollected()}
      />
    );
  }
  return (
    <ActionLink
      label="Save without a collection"
      busy={saved.savingUncollected}
      onPress={() => void saved.saveToUncollected()}
    />
  );
}

export default UncollectedActions;
