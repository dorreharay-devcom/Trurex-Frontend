import React from 'react';
import { View } from 'react-native';
import type { AssignmentSheetState } from '~/features/circles/hooks/assignment/useAssignmentSheet';
import CircleFormFields from '~/features/circles/ui/form/CircleFormFields';
import CircleSubmitButton from '~/features/circles/ui/form/CircleSubmitButton';

type Props = { sheet: AssignmentSheetState };

const CreateAndAssignForm = ({ sheet }: Props) => {
  return (
    <View className="gap-3" onLayout={sheet.autofocus.onFormLayout}>
      <CircleFormFields
        form={sheet.form}
        fieldBg="bg-search-field"
        nameInputRef={sheet.autofocus.nameInputRef}
      />

      <CircleSubmitButton
        label="Create & add"
        disabled={!sheet.form.canSubmit || sheet.inFlight}
        pending={sheet.inFlight}
        onPress={() => void sheet.submitCreateAndAssign()}
      />
    </View>
  );
};

export default CreateAndAssignForm;
