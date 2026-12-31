import React from 'react';
import { Modal, StatusBar, StyleSheet } from 'react-native';
import { GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { OVERLAY_MODAL_PLATFORM_PROPS } from '~/shared/config/overlaySheet';
import { isWeb } from '~/shared/lib/ui/platform';
import { Theme } from '~/shared/theme/Theme';
import { usePhotoViewer } from '~/features/rex-detail/hooks/viewer/usePhotoViewer';
import { usePhotoViewerKeyboard } from '~/features/rex-detail/hooks/viewer/usePhotoViewerKeyboard';
import type { ViewerPhoto } from '~/features/rex-detail/types/photoViewer';
import CarouselArrows from '../carousel/common/CarouselArrows';
import ViewerPage from './common/ViewerPage';
import ViewerTopBar from './common/ViewerTopBar';

const ADJUSTABLE_ACTIONS = [{ name: 'increment' }, { name: 'decrement' }];

type Props = {
  photos: readonly ViewerPhoto[];
  initialIndex: number;
  accessibilityLabelBase: string;
  bucket?: string;
  onClose: () => void;
};

function RexPhotoViewer({
  photos,
  initialIndex,
  accessibilityLabelBase,
  bucket = REX_IMAGES_BUCKET,
  onClose,
}: Props) {
  const count = photos.length;
  const viewer = usePhotoViewer({ count, initialIndex, onClose });
  usePhotoViewerKeyboard(viewer.goBy);

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      {...OVERLAY_MODAL_PLATFORM_PROPS}
      onRequestClose={onClose}
    >
      <StatusBar barStyle="light-content" />
      <GestureHandlerRootView style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, viewer.backdropStyle]} />
        <GestureDetector gesture={viewer.gesture}>
          <Animated.View
            style={styles.stage}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={accessibilityLabelBase}
            accessibilityValue={{ text: `Photo ${viewer.index + 1} of ${count}` }}
            accessibilityActions={ADJUSTABLE_ACTIONS}
            onAccessibilityAction={viewer.onAccessibilityAction}
            onAccessibilityEscape={onClose}
          >
            <Animated.View
              style={[
                styles.track,
                { width: viewer.width * count, height: viewer.height },
                viewer.trackStyle,
              ]}
            >
              {photos.map((photo, i) => (
                <ViewerPage
                  key={i}
                  bucket={bucket}
                  photo={photo}
                  width={viewer.width}
                  top={viewer.photoTop}
                  height={viewer.photoHeight}
                  zoomStyle={i === viewer.index ? viewer.zoomStyle : undefined}
                  accessibilityLabel={`${accessibilityLabelBase} ${i + 1} of ${count}`}
                  onAspectRatio={(ratio) => viewer.recordAspectRatio(i, ratio)}
                />
              ))}
            </Animated.View>
          </Animated.View>
        </GestureDetector>
        <ViewerTopBar
          position={viewer.index + 1}
          count={count}
          style={viewer.chromeStyle}
          onClose={onClose}
        />
        {isWeb && count > 1 ? (
          <CarouselArrows
            className="px-4"
            hasPrev={viewer.index > 0}
            hasNext={viewer.index < count - 1}
            onPrev={() => viewer.goBy(-1)}
            onNext={() => viewer.goBy(1)}
          />
        ) : null}
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  backdrop: { backgroundColor: Theme.colors.black },
  stage: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  track: { flexDirection: 'row' },
});

export default RexPhotoViewer;
