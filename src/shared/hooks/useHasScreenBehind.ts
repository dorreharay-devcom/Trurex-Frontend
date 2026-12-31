import { useNavigationState, useRoute } from '@react-navigation/native';

export function useHasScreenBehind(): boolean {
  const { key } = useRoute();
  return useNavigationState((state) => state.routes.findIndex((route) => route.key === key) > 0);
}
