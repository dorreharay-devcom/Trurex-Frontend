import React from 'react';
import SegmentedControl from '~/shared/ui/primitives/SegmentedControl';

export type RexRequestDetailTab = 'responses' | 'comments';

type Props = {
  active: RexRequestDetailTab;
  onChange: (tab: RexRequestDetailTab) => void;
  responseCount: number;
  commentCount: number;
};

function RexRequestDetailTabs({ active, onChange, responseCount, commentCount }: Props) {
  return (
    <SegmentedControl
      options={[
        { id: 'responses', label: `Recommended Rex · ${responseCount}` },
        { id: 'comments', label: `Comments · ${commentCount}` },
      ]}
      value={active}
      onChange={onChange}
    />
  );
}

export default RexRequestDetailTabs;
