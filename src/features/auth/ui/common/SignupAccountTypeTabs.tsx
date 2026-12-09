import React from 'react';
import { Text, View } from 'react-native';
import { Store, User } from 'lucide-react-native';
import {
  SIGNUP_ACCOUNT_TYPE,
  SIGNUP_ACCOUNT_TYPE_CONFIG,
  type SignupAccountType,
} from '~/features/auth/config/signupAccountType';
import { PillTabs, type PillTabOption } from '~/shared/ui/primitives/PillTabs';

const OPTIONS: readonly PillTabOption<SignupAccountType>[] = [
  {
    id: SIGNUP_ACCOUNT_TYPE.personal,
    label: SIGNUP_ACCOUNT_TYPE_CONFIG.personal.tabLabel,
    icon: User,
  },
  {
    id: SIGNUP_ACCOUNT_TYPE.business,
    label: SIGNUP_ACCOUNT_TYPE_CONFIG.business.tabLabel,
    icon: Store,
  },
];

type Props = {
  value: SignupAccountType;
  onChange: (type: SignupAccountType) => void;
  disabled?: boolean;
};

const SignupAccountTypeTabs = ({ value, onChange, disabled }: Props) => (
  <View className="gap-2">
    <Text className="text-center text-[11px] font-medium uppercase tracking-[1.5px] text-muted-foreground">
      Continue as
    </Text>
    <PillTabs options={OPTIONS} value={value} onChange={onChange} disabled={disabled} />
  </View>
);

export default SignupAccountTypeTabs;
