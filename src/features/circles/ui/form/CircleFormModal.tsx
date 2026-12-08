import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  Text,
  View,
} from 'react-native';
import { X } from 'lucide-react-native';
import type { CircleFormState } from '~/features/circles/hooks/useCircleForm';
import CircleFormFields from '~/features/circles/ui/form/CircleFormFields';
import { KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT } from '~/shared/config/keyboard';
import { Theme } from '~/shared/theme/Theme';
import { ModalToastLayer } from '~/shared/ui/toast/ModalToastLayer';
import { cn } from '~/shared/lib/ui/styles';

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
  const submitDisabled = !form.canSubmit || pending;

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT}
        className="flex-1 justify-center bg-black/50 px-4"
      >
        <View className="w-full max-w-md self-center rounded-xl border border-border bg-card p-4">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-base font-semibold text-foreground">{title}</Text>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close"
              className="p-1 active:opacity-70"
            >
              <X size={20} color={Theme.colors.muted} />
            </Pressable>
          </View>

          <CircleFormFields form={form} />

          <View className="mt-4 flex-row gap-2">
            <Pressable
              onPress={onClose}
              className="flex-1 items-center rounded-xl border border-border py-3 active:opacity-90"
            >
              <Text className="text-sm font-medium text-foreground">Cancel</Text>
            </Pressable>
            <Pressable
              onPress={onSubmit}
              disabled={submitDisabled}
              className={cn(
                'flex-1 items-center rounded-xl py-3',
                submitDisabled ? 'bg-primary/40' : 'bg-primary',
              )}
            >
              {pending ? (
                <ActivityIndicator color={Theme.colors.primaryForeground} />
              ) : (
                <Text className="text-sm font-semibold text-primary-foreground">{submitLabel}</Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
      <ModalToastLayer />
    </Modal>
  );
};

export default CircleFormModal;
