import React from 'react';
import { Text, View } from 'react-native';
import { cn } from '~/shared/lib/ui/styles';

type Fact = { label: string; value: string };

function WishListDetailFacts({ size, colour }: { size: string | null; colour: string | null }) {
  const facts: Fact[] = [
    size ? { label: 'Size', value: size } : null,
    colour ? { label: 'Colour', value: colour } : null,
  ].filter((fact): fact is Fact => fact != null);
  if (facts.length === 0) return null;

  return (
    <View className="overflow-hidden rounded-xl border border-border bg-card">
      {facts.map((fact, index) => (
        <View
          key={fact.label}
          className={cn(
            'flex-row items-center justify-between gap-3 px-4 py-3',
            index > 0 && 'border-t border-border',
          )}
        >
          <Text className="text-sm text-muted-foreground">{fact.label}</Text>
          <Text className="min-w-0 shrink text-right text-sm font-medium text-foreground">
            {fact.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

export default WishListDetailFacts;
