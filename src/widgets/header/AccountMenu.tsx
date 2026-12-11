import React, { type ReactNode } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ChevronDown, LogOut, Plus, Settings, Store, User, UserPlus } from 'lucide-react-native';
import { isWeb } from '~/shared/lib/ui/platform';
import { cn } from '~/shared/lib/ui/styles';
import { Theme } from '~/shared/theme/Theme';
import BottomSheet from '~/shared/ui/overlay/BottomSheet';
import { PillTabs, type PillTabOption } from '~/shared/ui/primitives/PillTabs';
import {
  ACCOUNT_MODE,
  ACCOUNT_MODE_OPTIONS,
  type AccountMode,
} from '~/features/business-account/config/accountMode';
import AccountMenuRow from '~/widgets/header/AccountMenuRow';
import AccountSwitcherRow from '~/widgets/header/AccountSwitcherRow';
import { useAccountMenu } from '~/widgets/hooks/useAccountMenu';

const MODE_ICON = {
  [ACCOUNT_MODE.personal]: User,
  [ACCOUNT_MODE.business]: Store,
} as const;

const TAB_OPTIONS: readonly PillTabOption<AccountMode>[] = ACCOUNT_MODE_OPTIONS.map((option) => ({
  ...option,
  icon: MODE_ICON[option.id],
}));

type Props = {
  compact: boolean;
  onInviteFriends?: () => void;
  children: ReactNode;
};

function AccountMenu({ compact, onInviteFriends, children }: Props) {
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
          {menu.showTabs ? (
            <View className="mb-2">
              <PillTabs options={TAB_OPTIONS} value={menu.tab} onChange={menu.setTab} />
            </View>
          ) : null}
          {menu.rows.map((row) => (
            <AccountSwitcherRow key={row.key} row={row} onPress={() => menu.selectRow(row)} />
          ))}
          {menu.canAdd ? (
            <AccountMenuRow icon={Plus} label="Add account" onPress={menu.addAccount} />
          ) : null}
          {onInviteFriends ? (
            <AccountMenuRow
              icon={UserPlus}
              label="Invite friends"
              onPress={() => {
                menu.hide();
                onInviteFriends();
              }}
            />
          ) : null}
          <AccountMenuRow icon={Settings} label="Settings" onPress={menu.openSettings} />
          <AccountMenuRow icon={LogOut} label="Log out" destructive onPress={menu.logOut} />
        </View>
      </BottomSheet>
    </>
  );
}

export default AccountMenu;
