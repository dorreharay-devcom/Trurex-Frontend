import type { Tab } from '~/shared/config/mainTabs';
import { toRexRoute } from '~/shared/config/routes';
import type { PushRouter } from '~/shared/lib/navigation/router';
import type { Recommendation, RecommendationOpenOptions } from '~/shared/types/recommendation';

export function openRex(
  router: PushRouter,
  rexId: string,
  tab: Tab,
  options?: RecommendationOpenOptions,
): void {
  router.push(toRexRoute(rexId, { ...options, tab }));
}

export function openRecommendation(
  router: PushRouter,
  rec: Recommendation,
  tab: Tab,
  options?: RecommendationOpenOptions,
): void {
  openRex(router, rec.id, tab, options);
}
