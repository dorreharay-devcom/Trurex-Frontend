import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { AssignmentSheetState } from '~/features/circles/hooks/assignment/useAssignmentSheet';
import {
  circleIconKind,
  hexToSoftIconBackground,
  parseCircleAccentHex,
} from '~/features/circles/lib/display';
import { CircleBubble, NewCircleBubble } from '~/features/circles/ui/CircleBubble';
import ScrollBottomFade from '~/features/circles/ui/assignment/ScrollBottomFade';
import { Theme } from '~/shared/theme/Theme';
import { isWeb } from '~/shared/lib/ui/platform';

const LIST_MAX_HEIGHT = isWeb ? 360 : 320;
const SCROLL_EVENT_THROTTLE_MS = 16;

type Props = { sheet: AssignmentSheetState };

const AssignableCircleList = ({
  sheet: {
    autofocus: { scrollRef },
    ...sheet
  },
}: Props) => {
  return (
    <View className="relative overflow-hidden">
      <ScrollView
        ref={scrollRef}
        style={{ maxHeight: LIST_MAX_HEIGHT }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={SCROLL_EVENT_THROTTLE_MS}
        onLayout={sheet.scrollFade.onLayout}
        onScroll={sheet.scrollFade.onScroll}
        onContentSizeChange={sheet.scrollFade.onContentSizeChange}
      >
        {sheet.assignableCircles.length === 0 ? (
          <Text className="mb-4 text-sm text-muted-foreground">
            This person is already in all of your circles.
          </Text>
        ) : null}

        <View className="flex-row flex-wrap gap-x-1.5 gap-y-4 pb-2">
          <NewCircleBubble disabled={sheet.inFlight} onPress={sheet.openCreateForm} />
          {sheet.assignableCircles.map((circle) => {
            const accent = parseCircleAccentHex(circle) ?? Theme.colors.primary;
            return (
              <CircleBubble
                key={circle.id}
                title={circle.name}
                iconKind={circleIconKind(circle)}
                accent={accent}
                iconBg={hexToSoftIconBackground(accent)}
                pending={sheet.pendingCircleId === circle.id}
                disabled={sheet.inFlight}
                onPress={() => sheet.assign(circle.id)}
              />
            );
          })}
        </View>
      </ScrollView>
      <ScrollBottomFade visible={sheet.scrollFade.showBottomFade} />
    </View>
  );
};

export default AssignableCircleList;
