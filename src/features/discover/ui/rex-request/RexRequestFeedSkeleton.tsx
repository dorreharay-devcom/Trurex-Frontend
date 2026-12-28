import React from 'react';
import { View } from 'react-native';
import RexRequestCardSkeleton from '~/features/rex-requests/ui/feed/RexRequestCardSkeleton';
import { webCardStyle } from '~/shared/lib/ui/styles';

const LOADING_SKELETON_COUNT = 3;

const RexRequestFeedSkeleton = () => (
  <>
    {Array.from({ length: LOADING_SKELETON_COUNT }, (_, i) => (
      <View key={i} className="mb-4 px-4" style={webCardStyle}>
        <RexRequestCardSkeleton />
      </View>
    ))}
  </>
);

export default RexRequestFeedSkeleton;
