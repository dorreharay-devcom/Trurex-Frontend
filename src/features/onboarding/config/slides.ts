import type { OnboardingSlide } from '~/features/onboarding/types/onboardingSlide';

export const ONBOARDING_SLIDES: readonly OnboardingSlide[] = [
  {
    key: 'trusted-circle',
    eyebrow: 'Welcome to TruRex',
    title: 'Recommendations from people you actually trust.',
    body: 'Say goodbye to manipulated 5-star reviews and influencer hype. Discover authentic spots shared directly by your network.',
    illustration: require('@assets/onboarding/trustedCircle.png'),
  },
  {
    key: 'rex-card',
    eyebrow: 'The new standard',
    title: 'Rex that actually\ntell you something.',
    body: 'More than a comment. Rate what matters with custom scorecards, tag the highlights, and keep an honest record of every visit.',
    illustration: require('@assets/onboarding/rexCard.png'),
  },
  {
    key: 'rex-request',
    eyebrow: 'Rex Request',
    title: 'Need a recommendation? Just ask.',
    body: 'Planning a trip or dinner? Send a Rex Request to your Circle and watch the recommendations roll in.',
    illustration: require('@assets/onboarding/rexRequest.png'),
  },
  {
    key: 'gems-wishlist',
    eyebrow: 'Gems & Wishlist',
    title: 'All your favourites\nin one place.',
    body: 'Group places into shareable Gem collections or save them to your Wishlist, so you never forget where to go next.',
    illustration: require('@assets/onboarding/gemsWishlist.png'),
  },
];

export const ONBOARDING_NEXT_LABEL = 'Next';
export const ONBOARDING_FINISH_LABEL = 'Start Rexing';
export const ONBOARDING_SKIP_LABEL = 'Skip';
