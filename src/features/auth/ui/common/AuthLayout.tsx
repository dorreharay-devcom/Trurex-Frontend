import React, { type ComponentProps, type ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT } from '~/shared/config/keyboard';
import { Theme } from '~/shared/theme/Theme';
import { isIos, isWeb } from '~/shared/lib/ui/platform';
import AuthBackButton from '~/features/auth/ui/common/AuthBackButton';

const FORM_MAX_WIDTH = 384;
const HORIZONTAL_PADDING = 32;
const TOP_PADDING = 48;
const WEB_BOTTOM_PADDING = 48;
const NATIVE_BOTTOM_PADDING = 64;
const WEB_BACK_TOP = 16;
const NATIVE_BACK_TOP_GAP = 8;

type Props = {
  back?: Omit<ComponentProps<typeof AuthBackButton>, 'style'>;
  children: ReactNode;
};

const AuthLayout = ({ back, children }: Props) => {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const backButton = back ? (
    <AuthBackButton
      {...back}
      style={{ top: isWeb ? WEB_BACK_TOP : insets.top + NATIVE_BACK_TOP_GAP }}
    />
  ) : null;

  if (isWeb) {
    return (
      <KeyboardAvoidingView className="flex-1 bg-background">
        <ScrollView
          className="flex-1 bg-background"
          contentContainerClassName="flex-grow px-8 py-12"
          contentContainerStyle={{ paddingBottom: WEB_BOTTOM_PADDING }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="none"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 items-center justify-center">
            <View className="w-full max-w-sm gap-8">{children}</View>
          </View>
        </ScrollView>
        {backButton}
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={KEYBOARD_BEHAVIOR_PADDING_OR_HEIGHT}
      style={{ flex: 1, backgroundColor: Theme.colors.background }}
    >
      <ScrollView
        style={{ flex: 1, backgroundColor: Theme.colors.background }}
        contentContainerStyle={{
          minHeight: height,
          paddingHorizontal: HORIZONTAL_PADDING,
          paddingTop: insets.top + TOP_PADDING,
          paddingBottom: insets.bottom + NATIVE_BOTTOM_PADDING,
        }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={isIos ? 'interactive' : 'none'}
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: '100%', maxWidth: FORM_MAX_WIDTH, gap: 32 }}>{children}</View>
        </View>
      </ScrollView>
      {backButton}
    </KeyboardAvoidingView>
  );
};

export default AuthLayout;
