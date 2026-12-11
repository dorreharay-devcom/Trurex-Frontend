import React from 'react';
import { MapPinOff } from 'lucide-react-native';
import SwitchRow from '~/shared/ui/primitives/SwitchRow';

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function OnlinePlaceToggle({ checked, onChange }: Props) {
  return (
    <SwitchRow
      icon={MapPinOff}
      title="No fixed address"
      subtitle="A person, service or something online"
      value={checked}
      onChange={onChange}
    />
  );
}

export default OnlinePlaceToggle;
