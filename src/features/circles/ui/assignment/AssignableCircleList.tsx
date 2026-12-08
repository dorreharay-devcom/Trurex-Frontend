import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { AssignmentSheetState } from '~/features/circles/hooks/assignment/useAssignmentSheet';
import AssignableCircleRow from '~/features/circles/ui/assignment/AssignableCircleRow';
import CreateCircleTrigger from '~/features/circles/ui/assignment/CreateCircleTrigger';
import ScrollBottomFade from '~/features/circles/ui/assignment/ScrollBottomFade';
import { isWeb } from '~/shared/lib/ui/platform';

const LIST_MAX_HEIGHT = isWeb ? 360 : 320;
const SCROLL_EVENT_THROTTLE_MS = 16;

type Props = { sheet: AssignmentSheetState };

const Divider = () => <View className="ml-[72px] h-px bg-border" />;

const AssignableCircleList = ({ sheet }: Props) => {
  return (
    <View className="relative overflow-hidden">
      <ScrollView
        ref={sheet.autofocus.scrollRef}
        style={{ maxHeight: LIST_MAX_HEIGHT }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={SCROLL_EVENT_THROTTLE_MS}
        onLayout={sheet.scrollFade.onLayout}
        onScroll={sheet.scrollFade.onScroll}
        onContentSizeChange={sheet.scrollFade.onContentSizeChange}
      >
        {sheet.assignableCircles.length === 0 ? (
          <Text className="mb-3 text-sm text-muted-foreground">
            This person is already in all of your circles.
          </Text>
        ) : null}

        <View className="overflow-hidden rounded-xl border border-border bg-card">
          {sheet.assignableCircles.map((circle) => (
            <View key={circle.id}>
              <AssignableCircleRow
                circle={circle}
                pending={sheet.pendingCircleId === circle.id}
                disabled={sheet.inFlight}
                onPress={() => sheet.assign(circle.id)}
              />
              <Divider />
            </View>
          ))}
          <CreateCircleTrigger disabled={sheet.inFlight} onPress={sheet.openCreateForm} />
        </View>
      </ScrollView>
      <ScrollBottomFade visible={sheet.scrollFade.showBottomFade} />
    </View>
  );
};

export default AssignableCircleList;
