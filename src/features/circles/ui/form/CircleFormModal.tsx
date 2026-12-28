import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CircleFormState } from '~/features/circles/hooks/useCircleForm';
import CircleFormFields from '~/features/circles/ui/form/CircleFormFields';
import CircleSheetHeader from '~/features/circles/ui/form/CircleSheetHeader';
import CircleSubmitButton from '~/features/circles/ui/form/CircleSubmitButton';
import { modalConfig } from '~/shared/config/overlaySheet';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import BottomSheet from '~/shared/ui/overlay/BottomSheet';

const { minSafeBottom } = modalConfig.layout;

type Props = {
  open: boolean;
  title: string;
  submitLabel: string;
  form: CircleFormState;
  pending: boolean;
  onClose: () => void;
  onSubmit: () => void;
};

const CircleFormModal = ({ open, title, submitLabel, form, pending, onClose, onSubmit }: Props) => {
  const insets = useSafeAreaInsets();

  return (
    <BottomSheet open={open} onClose={onClose}>
      <View
        className={cn('px-4', isWeb && 'pt-4')}
        style={{ paddingBottom: isWeb ? minSafeBottom : Math.max(insets.bottom, minSafeBottom) }}
      >
        <CircleSheetHeader title={title} onClose={onClose} />
        <View className="gap-3">
          <CircleFormFields form={form} />
          <CircleSubmitButton
            label={submitLabel}
            disabled={!form.canSubmit || pending}
            pending={pending}
            onPress={onSubmit}
          />
        </View>
      </View>
    </BottomSheet>
  );
};

export default CircleFormModal;
