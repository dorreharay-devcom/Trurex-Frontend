import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowLeft, X } from 'lucide-react-native';
import { useAssignmentSheet } from '~/features/circles/hooks/assignment/useAssignmentSheet';
import AssignableCircleList from '~/features/circles/ui/assignment/AssignableCircleList';
import AssignmentSheetShell from '~/features/circles/ui/assignment/AssignmentSheetShell';
import CreateAndAssignForm from '~/features/circles/ui/assignment/CreateAndAssignForm';
import SectionSpinner from '~/features/circles/ui/common/SectionSpinner';
import { Theme } from '~/shared/theme/Theme';

type Props = {
  open: boolean;
  onClose: () => void;
  memberId: string;
  memberName: string;
};

type HeaderProps = {
  title: string;
  subtitle: string;
  onBack?: () => void;
  onClose: () => void;
};

const SheetHeader = ({ title, subtitle, onBack, onClose }: HeaderProps) => (
  <View className="mb-4 flex-row items-start gap-3">
    {onBack ? (
      <Pressable
        onPress={onBack}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Back to circles"
        className="p-1 active:opacity-70"
      >
        <ArrowLeft size={20} color={Theme.colors.secondaryText} />
      </Pressable>
    ) : null}
    <View className="min-w-0 flex-1">
      <Text className="font-display text-lg text-foreground">{title}</Text>
      <Text className="text-sm text-muted-foreground" numberOfLines={1}>
        {subtitle}
      </Text>
    </View>
    <Pressable
      onPress={onClose}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Close"
      className="p-1 active:opacity-70"
    >
      <X size={22} color={Theme.colors.secondaryText} />
    </Pressable>
  </View>
);

const CircleAssignmentSheet = ({ open, onClose, memberId, memberName }: Props) => {
  const sheet = useAssignmentSheet({ open, memberId, onClose });

  return (
    <AssignmentSheetShell open={open} onClose={onClose}>
      {sheet.showCreate ? (
        <>
          <SheetHeader
            title="New circle"
            subtitle={`${memberName} will be added to it`}
            onBack={sheet.closeCreateForm}
            onClose={onClose}
          />
          <CreateAndAssignForm sheet={sheet} />
        </>
      ) : (
        <>
          <SheetHeader title="Add to a circle" subtitle={memberName} onClose={onClose} />
          {sheet.circlesLoading ? (
            <SectionSpinner className="items-center py-8" />
          ) : (
            <AssignableCircleList sheet={sheet} />
          )}
        </>
      )}
    </AssignmentSheetShell>
  );
};

export default CircleAssignmentSheet;
