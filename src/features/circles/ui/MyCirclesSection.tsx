import React, { useState } from 'react';
import { Text } from 'react-native';
import { useMyCircleRows } from '~/features/circles/hooks/data/useMyCircleRows';
import CircleBubbleSkeleton from '~/features/circles/ui/CircleBubbleSkeleton';
import CircleList from '~/features/circles/ui/CircleList';
import CreateCircleModal from '~/features/circles/ui/CreateCircleModal';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';

type Props = {
  enabled: boolean;
  onOpenCircle: (circleId: string) => void;
};

const MyCirclesSection = ({ enabled, onOpenCircle }: Props) => {
  const { displayRows, isLoading, isError, retry } = useMyCircleRows(enabled);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <>
      <Text accessibilityRole="header" className="mb-3 text-base font-semibold text-foreground">
        My Circles
      </Text>

      <CreateCircleModal open={showCreate} onClose={() => setShowCreate(false)} />

      {isLoading && (
        <CircleBubbleSkeleton withSubtitle className="flex-nowrap gap-x-3 overflow-hidden" />
      )}

      {isError && <QueryErrorState title="Couldn't load circles" onRetry={retry} />}

      {!isLoading && !isError && (
        <CircleList
          rows={displayRows}
          onOpenCircle={onOpenCircle}
          onCreate={() => setShowCreate(true)}
        />
      )}
    </>
  );
};

export default MyCirclesSection;
