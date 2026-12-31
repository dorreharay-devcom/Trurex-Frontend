import type { Tab } from '~/shared/config/mainTabs';
import { toCreateRexRequestRoute, toRexRequestRoute } from '~/shared/config/routes';
import type { PushRouter } from '~/shared/lib/navigation/router';

export function openCreateRexRequest(
  router: PushRouter,
  options?: { editRequestId?: string },
): void {
  router.push(toCreateRexRequestRoute(options));
}

export function openRexRequest(router: PushRouter, requestId: string, tab: Tab): void {
  router.push(toRexRequestRoute(requestId, tab));
}
