import { useWindowDimensions } from 'react-native';
import { isWeb } from '~/shared/lib/ui/platform';

const COMPACT_MAX_WIDTH = 640;

export function useCompactLayout(): boolean {
  const { width } = useWindowDimensions();
  return !isWeb || width < COMPACT_MAX_WIDTH;
}
