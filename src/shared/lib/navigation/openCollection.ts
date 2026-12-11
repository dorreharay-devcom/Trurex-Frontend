import type { Href } from 'expo-router';

type Router = {
  push: (href: Href) => void;
};

export function toCollectionRoute(collectionId: string): string {
  return `/collection/${collectionId}`;
}

export function openCollection(router: Router, collectionId: string): void {
  router.push(toCollectionRoute(collectionId) as Href);
}
