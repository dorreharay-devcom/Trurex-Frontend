import { useLocalSearchParams } from 'expo-router';
import { isTab, type Tab } from '~/shared/config/mainTabs';

export function useOriginTab(fallback: Tab): Tab {
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  return isTab(tab) ? tab : fallback;
}
