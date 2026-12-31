import type { Href } from 'expo-router';
import type { Tab } from '~/shared/config/mainTabs';
import type { PushRouter } from '~/shared/lib/navigation/router';

export function toCollectionRoute(collectionId: string): string {
  return `/collection/${collectionId}`;
}

export function openCollection(router: PushRouter, collectionId: string, tab: Tab): void {
  router.push(`${toCollectionRoute(collectionId)}?tab=${tab}` as Href);
}
