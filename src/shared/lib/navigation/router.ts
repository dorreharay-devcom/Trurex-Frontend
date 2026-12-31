import type { Href } from 'expo-router';

export type PushRouter = {
  push: (href: Href) => void;
};
