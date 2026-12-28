import React from 'react';
import { Text, TextInput, View, type TextInput as TextInputType } from 'react-native';
import type { CircleFormState } from '~/features/circles/hooks/useCircleForm';
import {
  Theme,
  textFieldCaretStyle,
  textFieldMultilineStyle,
  textFieldSingleLineDefaultHeightStyle,
  textFieldSingleLineStyle,
} from '~/shared/theme/Theme';
import CircleColorPicker from '~/features/circles/ui/form/CircleColorPicker';

const NAME_MAX_LENGTH = 40;
const DESCRIPTION_MAX_LENGTH = 100;

type Props = {
  form: CircleFormState;
  nameInputRef?: React.RefObject<TextInputType | null>;
};

const FIELD_CLASS_NAME =
  'rounded-xl border border-border bg-search-field px-3 py-3 text-sm text-foreground';

const CircleFormFields = ({ form, nameInputRef }: Props) => {
  return (
    <View className="gap-3">
      <TextInput
        ref={nameInputRef}
        placeholder="Circle name..."
        placeholderTextColor={Theme.colors.muted}
        value={form.name}
        onChangeText={form.setName}
        maxLength={NAME_MAX_LENGTH}
        className={FIELD_CLASS_NAME}
        style={[
          textFieldCaretStyle,
          textFieldSingleLineStyle,
          textFieldSingleLineDefaultHeightStyle,
        ]}
      />
      <TextInput
        placeholder="Description (optional)"
        placeholderTextColor={Theme.colors.muted}
        value={form.description}
        onChangeText={form.setDescription}
        maxLength={DESCRIPTION_MAX_LENGTH}
        multiline
        className={`min-h-[44px] ${FIELD_CLASS_NAME}`}
        style={[textFieldCaretStyle, textFieldMultilineStyle]}
      />
      <View>
        <Text className="mb-2 text-xs text-muted-foreground">Color</Text>
        <CircleColorPicker selected={form.color} onSelect={form.setColor} />
      </View>
    </View>
  );
};

export default CircleFormFields;
