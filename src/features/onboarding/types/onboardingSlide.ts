import type { ImageSource } from 'expo-image';

export type OnboardingSlide = {
  key: string;
  eyebrow: string;
  title: string;
  body: string;
  illustration: ImageSource;
};

export type ProgressSegmentState = 'seen' | 'active' | 'upcoming';
