import React, { type ReactNode } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ChevronDown, LogOut } from 'lucide-react-native';
import AccountModeOptions from '~/features/business-account/ui/AccountModeOptions';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import { Theme } from '~/shared/theme/Theme';
import BottomSheet from '~/shared/ui/overlay/BottomSheet';
import AccountMenuIdentity from '~/widgets/header/AccountMenuIdentity';
import AccountMenuRow from '~/widgets/header/AccountMenuRow';
import { useAccountMenu } from '~/widgets/hooks/useAccountMenu';

type Props = {
  compact: boolean;
  children: ReactNode;
};

function AccountMenu({ compact, children }: Props) {
  const menu = useAccountMenu();

  return (
    <>
      <TouchableOpacity
        onPress={menu.show}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Account menu"
        className={cn(
          'flex-row items-center',
          compact
            ? 'rounded-full p-1'
            : 'gap-0.5 rounded-xl border border-border bg-background p-1 pr-1.5',
        )}
      >
        {children}
        {compact ? null : (
          <View className="items-center justify-center p-1">
            <ChevronDown size={16} color={Theme.colors.foreground} />
          </View>
        )}
      </TouchableOpacity>
      <BottomSheet open={menu.open} onClose={menu.hide}>
        <View className={cn('gap-0.5 px-3 pb-6', isWeb && 'pt-4')}>
          {menu.activeProfile ? <AccountMenuIdentity profile={menu.activeProfile} /> : null}
          {menu.canSwitch ? (
            <AccountModeOptions mode={menu.mode} onSelect={menu.selectMode} />
          ) : null}
          <AccountMenuRow icon={LogOut} label="Log out" destructive onPress={menu.logOut} />
        </View>
      </BottomSheet>
    </>
  );
}

export default AccountMenu;
