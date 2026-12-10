import React, { useState } from 'react';
import { Layers } from 'lucide-react-native';
import { View, Text, Pressable, Switch } from 'react-native';
import {
  MAP_ACTION_INSET,
  MAP_LAYER_ABOVE_LOCATE,
  MAP_RIGHT_CONTROLS_BOTTOM,
} from '~/features/map/config/mapUi';
import {
  MAP_PIN_COLOR,
  MAP_PIN_GLYPH,
  MAP_PIN_GLYPH_COLOR,
  MAP_PIN_TYPE,
} from '~/features/map/config/pins';
import { Theme } from '~/shared/theme/Theme';
import { androidElevation } from '~/shared/lib/ui/styles';
import type { MapPinType, PinVisibility } from '~/features/map/types/mapPin';

type Props = {
  visibility: PinVisibility;
  onChange: (v: PinVisibility) => void;
};

type LayerKey = keyof Pick<PinVisibility, 'network' | 'rex' | 'saved' | 'beenHere'>;

const layerRows: { key: LayerKey; label: string }[] = [
  { key: MAP_PIN_TYPE.rex, label: 'Rex' },
  { key: MAP_PIN_TYPE.network, label: 'Trusted Rex' },
  { key: MAP_PIN_TYPE.saved, label: 'Saved / Want to Go' },
  { key: MAP_PIN_TYPE.beenHere, label: 'Been Here' },
];

function PinDot({ pinType }: { pinType: MapPinType }) {
  return (
    <View
      className="h-6 w-6 shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: MAP_PIN_COLOR[pinType] }}
    >
      <Text className="text-[11px]" style={{ color: MAP_PIN_GLYPH_COLOR[pinType] }}>
        {MAP_PIN_GLYPH[pinType]}
      </Text>
    </View>
  );
}

const MapLayerToggle = ({ visibility, onChange }: Props) => {
  const [open, setOpen] = useState(false);

  const toggle = (key: keyof PinVisibility) => {
    onChange({ ...visibility, [key]: !visibility[key] });
  };

  return (
    <View
      className="absolute z-[1100] items-end"
      style={[
        {
          position: 'absolute',
          right: MAP_ACTION_INSET,
          bottom: MAP_RIGHT_CONTROLS_BOTTOM + MAP_LAYER_ABOVE_LOCATE,
          zIndex: 1100,
        },
        androidElevation(12),
      ]}
    >
      {open ? (
        <View className="mb-2 w-60 gap-1 rounded-2xl border border-border bg-card p-3 shadow-md">
          <Text className="mb-1 text-sm font-semibold text-foreground">Show on map</Text>
          {layerRows.map((l) => (
            <View key={l.key} className="flex-row items-center gap-2.5 py-1">
              <PinDot pinType={l.key} />
              <Text className="flex-1 text-sm text-foreground">{l.label}</Text>
              <Switch
                value={visibility[l.key]}
                onValueChange={() => toggle(l.key)}
                trackColor={{ false: Theme.colors.border, true: Theme.colors.primary }}
                thumbColor={Theme.colors.white}
              />
            </View>
          ))}
          <View className="mt-1 flex-row items-center gap-2.5 border-t border-border pt-2.5">
            <PinDot pinType={MAP_PIN_TYPE.overlap} />
            <Text className="flex-1 text-xs text-muted-foreground">
              Overlap: a place that fits more than one of these
            </Text>
          </View>
        </View>
      ) : null}

      <Pressable
        onPress={() => setOpen(!open)}
        className={`h-10 w-10 items-center justify-center rounded-xl border shadow-md ${
          open ? 'border-primary bg-primary' : 'border-border bg-card'
        }`}
        accessibilityRole="button"
        accessibilityLabel="Map layers"
      >
        <Layers size={16} color={open ? Theme.colors.primaryForeground : Theme.colors.foreground} />
      </Pressable>
    </View>
  );
};

export default MapLayerToggle;
