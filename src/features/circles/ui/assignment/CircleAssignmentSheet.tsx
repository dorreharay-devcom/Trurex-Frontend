import React from 'react';
import { useAssignmentSheet } from '~/features/circles/hooks/assignment/useAssignmentSheet';
import AssignableCircleList from '~/features/circles/ui/assignment/AssignableCircleList';
import AssignmentSheetShell from '~/features/circles/ui/assignment/AssignmentSheetShell';
import CreateAndAssignForm from '~/features/circles/ui/assignment/CreateAndAssignForm';
import CircleBubbleSkeleton from '~/features/circles/ui/CircleBubbleSkeleton';
import CircleSheetHeader from '~/features/circles/ui/form/CircleSheetHeader';

type Props = {
  open: boolean;
  onClose: () => void;
  memberId: string;
  memberName: string;
};

const CircleAssignmentSheet = ({ open, onClose, memberId, memberName }: Props) => {
  const sheet = useAssignmentSheet({ open, memberId, onClose });

  return (
    <AssignmentSheetShell open={open} onClose={onClose}>
      {sheet.showCreate ? (
        <>
          <CircleSheetHeader
            title="New circle"
            subtitle={`${memberName} will be added to it`}
            onBack={sheet.closeCreateForm}
            onClose={onClose}
          />
          <CreateAndAssignForm sheet={sheet} />
        </>
      ) : (
        <>
          <CircleSheetHeader title="Add to a circle" subtitle={memberName} onClose={onClose} />
          {sheet.circlesLoading ? (
            <CircleBubbleSkeleton className="pb-2" />
          ) : (
            <AssignableCircleList sheet={sheet} />
          )}
        </>
      )}
    </AssignmentSheetShell>
  );
};

export default CircleAssignmentSheet;
