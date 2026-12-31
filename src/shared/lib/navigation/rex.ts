import type { Href } from 'expo-router';
import type { AddYourOwnRecSource } from '~/features/rex-create/lib/addYourOwn';
import { createPrefillHandoff } from '~/features/rex-create/lib/createPrefillHandoff';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';
import type { Tab } from '~/shared/config/mainTabs';
import { toCreateRoute, toRexRoute } from '~/shared/config/routes';

export { toCreateRoute };

type Router = {
  push: (href: Href) => void;
};

export function openCreateRex(
  router: Router,
  options?: { editRexId?: string; prefill?: AddYourOwnRecSource },
): void {
  if (options?.prefill) createPrefillHandoff.set(options.prefill);
  router.push(toCreateRoute({ editRexId: options?.editRexId }));
}

export function openRex(
  router: Router,
  rexId: string,
  tab: Tab,
  options?: RecommendationOpenOptions,
): void {
  router.push(toRexRoute(rexId, { ...options, tab }));
}

export function openRecommendation(
  router: Router,
  rec: Recommendation,
  tab: Tab,
  options?: RecommendationOpenOptions,
): void {
  openRex(router, rec.id, tab, options);
}
