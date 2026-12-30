import type { ReactNode } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export type OverlayModalProps = {
  visible?: boolean;
  /** When true, render sheet in-tree (route overlays) instead of RN Modal. */
  embedded?: boolean;
  swipeToClose?: boolean;
  onRequestClose: () => void;
  onDismiss?: () => void;
  contentTranslateY: SharedValue<number>;
  backdropBackground?: string;
  children: ReactNode;
};
