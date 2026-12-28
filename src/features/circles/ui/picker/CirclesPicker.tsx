import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { CREATE_REC_STEP_INNER } from '~/features/rex-create/config/layout';
import type { CircleDisplayRow } from '~/shared/types/circles';
import {
  circleSelectionSummary,
  effectiveCirclesAfterLoadError,
  partitionPublicAndPrivateRings,
} from '~/features/circles/lib/circlesPicker';
import CreateStepTitle from '~/features/rex-create/ui/CreateStepTitle';
import CircleBubbleSkeleton from '~/features/circles/ui/CircleBubbleSkeleton';
import CreateCircleModal from '~/features/circles/ui/CreateCircleModal';
import CircleBubbleGrid from './CircleBubbleGrid';
import { Lock } from 'lucide-react-native';
import SwitchRow from '~/shared/ui/primitives/SwitchRow';

type Props = {
  circles: CircleDisplayRow[];
  loading: boolean;
  loadError: boolean;
  onRetry: () => void;
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  showPrivateOption?: boolean;
  privateSelected?: boolean;
  onPrivateSelectedChange?: (selected: boolean) => void;
  subtitle?: string;
};

const CirclesPicker: React.FC<Props> = ({
  circles,
  loading,
  loadError,
  onRetry,
  selectedIds,
  onToggle,
  showPrivateOption = true,
  privateSelected = false,
  onPrivateSelectedChange,
  subtitle = 'Tap the circles you want to share with.',
}) => {
  const [showCreate, setShowCreate] = useState(false);
  const visible = useMemo(
    () => effectiveCirclesAfterLoadError(loadError, circles),
    [loadError, circles],
  );
  const ordered = useMemo(() => {
    const { publicCircle, ringsInnerToBroader } = partitionPublicAndPrivateRings(visible);
    return publicCircle ? [publicCircle, ...ringsInnerToBroader] : [];
  }, [visible]);
  const isPrivate = showPrivateOption && privateSelected;

  return (
    <>
      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="items-center pb-36"
      >
        <View className={`${CREATE_REC_STEP_INNER} gap-5`}>
          <View className="items-center gap-2">
            <CreateStepTitle>Who can see it?</CreateStepTitle>
            <Text className="text-center text-sm text-muted-foreground">{subtitle}</Text>
          </View>

          {showPrivateOption ? (
            <SwitchRow
              icon={Lock}
              title="Only me"
              subtitle="Keep this Rex private"
              value={privateSelected}
              onChange={(value) => onPrivateSelectedChange?.(value)}
            />
          ) : null}

          {loadError ? (
            <View className="items-center gap-3 py-4">
              <Text className="text-center text-sm text-destructive">
                Couldn&apos;t load your circles. Check your connection and try again.
              </Text>
              <Pressable
                onPress={onRetry}
                accessibilityRole="button"
                className="rounded-xl border border-border bg-card px-4 py-2 active:opacity-90"
              >
                <Text className="text-sm font-medium text-foreground">Retry</Text>
              </Pressable>
            </View>
          ) : null}

          {loading ? <CircleBubbleSkeleton className="justify-center" withSubtitle /> : null}

          {!loading && ordered.length > 0 ? (
            <View className="gap-5">
              <Text className="text-center text-sm font-medium text-foreground">
                {isPrivate ? 'Only you can see this Rex' : circleSelectionSummary(selectedIds.size)}
              </Text>
              <CircleBubbleGrid
                circles={ordered}
                selectedIds={selectedIds}
                onToggle={onToggle}
                onCreate={() => setShowCreate(true)}
                disabled={isPrivate}
              />
            </View>
          ) : null}
        </View>
      </ScrollView>

      <CreateCircleModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={(id) => {
          if (!selectedIds.has(id)) onToggle(id);
        }}
      />
    </>
  );
};

export default CirclesPicker;
