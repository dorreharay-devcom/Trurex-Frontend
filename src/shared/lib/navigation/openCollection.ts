import type { Href } from 'expo-router';
import type { Tab } from '~/shared/config/mainTabs';

type Router = {
  push: (href: Href) => void;
};

export function toCollectionRoute(collectionId: string): string {
  return `/collection/${collectionId}`;
}

export function openCollection(router: Router, collectionId: string, tab: Tab): void {
  router.push(`${toCollectionRoute(collectionId)}?tab=${tab}` as Href);
}
