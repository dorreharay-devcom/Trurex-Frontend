import React from 'react';
import { View } from 'react-native';
import AuthLayout from '~/features/auth/ui/common/AuthLayout';
import AuthGeneralError from '~/features/auth/ui/common/AuthGeneralError';
import { Button } from '~/shared/ui/primitives/Button';
import { Input } from '~/shared/ui/primitives/Input';
import {
  AuthBrandHeader,
  AuthOrDivider,
  AuthSwitchLink,
  AuthTermsAcceptanceField,
  ForgotPasswordLink,
  InviteCodeInput,
  OAuthSocialButtons,
  useLoginByEmail,
} from '~/features/auth';

const LoginPage = () => {
  const { invite, ...login } = useLoginByEmail();
  const { inputRef: inviteInputRef, ...inviteField } = invite;

  return (
    <AuthLayout>
      <AuthBrandHeader subtitle="Sign in to your account" />

      <OAuthSocialButtons
        disabled={login.busy}
        onGooglePress={() => login.handleOAuthLogin('google')}
        onApplePress={() => login.handleOAuthLogin('apple')}
      />

      <AuthOrDivider />

      <View className="gap-6">
        <Input
          label="Email"
          value={login.email}
          onChangeText={login.onEmailChange}
          placeholder="you@example.com"
          keyboardType="email-address"
          error={login.errors.email}
        />

        <Input
          label="Password"
          labelRight={<ForgotPasswordLink onPress={login.goToForgotPassword} />}
          value={login.password}
          onChangeText={login.onPasswordChange}
          placeholder="Your password"
          secure
          error={login.errors.password}
        />

        {inviteField.enabled && (
          <InviteCodeInput
            ref={inviteInputRef}
            value={inviteField.value}
            onChange={inviteField.onChange}
            error={inviteField.error}
          />
        )}

        <AuthTermsAcceptanceField variant="login" />

        <Button
          title="Sign in"
          onPress={login.handleLogin}
          loading={login.loading}
          disabled={login.busy}
          className="w-full"
        />
        <AuthGeneralError message={login.errors.general} className="mt-1" />
      </View>

      <AuthSwitchLink
        prompt="Don't have an account?"
        actionLabel="Sign up"
        onPress={login.goToSignup}
        accessibilityLabel="Sign up"
      />

      {login.addingAccount ? (
        <AuthSwitchLink
          prompt="Changed your mind?"
          actionLabel="Go back"
          onPress={login.cancelAddAccount}
          accessibilityLabel="Go back to your account"
        />
      ) : null}
    </AuthLayout>
  );
};

export default LoginPage;
