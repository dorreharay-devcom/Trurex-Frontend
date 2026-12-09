import React, { useState } from 'react';
import { Pressable, View, Text } from 'react-native';
import { Quote } from 'lucide-react-native';
import { Theme } from '~/shared/theme/Theme';

const COLLAPSED_LINES = 4;
const COLLAPSIBLE_MIN_CHARS = 180;

function DetailQuote({ text }: { text: string | undefined | null }) {
  const [expanded, setExpanded] = useState(false);
  if (!text) return null;
  const collapsible = text.length > COLLAPSIBLE_MIN_CHARS;

  return (
    <View className="rounded-xl border-l-4 border-primary bg-accent p-4">
      <View className="flex-row items-start gap-2">
        <Quote size={20} color={Theme.brand.colorDark} style={{ marginTop: 2 }} />
        <View className="min-w-0 flex-1 gap-2">
          <Text
            className="break-words text-base italic leading-relaxed text-foreground"
            numberOfLines={collapsible && !expanded ? COLLAPSED_LINES : undefined}
          >
            &quot;{text}&quot;
          </Text>
          {collapsible ? (
            <Pressable
              onPress={() => setExpanded((value) => !value)}
              hitSlop={6}
              accessibilityRole="button"
              className="self-start active:opacity-70"
            >
              <Text className="text-sm font-semibold text-accent-foreground">
                {expanded ? 'Show less' : 'Read more'}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

export default DetailQuote;
