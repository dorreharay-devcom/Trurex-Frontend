import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useOnboarding } from '~/features/onboarding/hooks/useOnboarding';
import { ONBOARDING_MAX_WIDTH } from '~/features/onboarding/config/layout';
import OnboardingHeader from '~/features/onboarding/ui/OnboardingHeader';
import OnboardingSlideView from '~/features/onboarding/ui/OnboardingSlideView';
import OnboardingFooter from '~/features/onboarding/ui/OnboardingFooter';

const OnboardingPage = () => {
  const insets = useSafeAreaInsets();
  const onboarding = useOnboarding();

  return (
    <View
      className="flex-1 items-center bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <View className="w-full flex-1" style={{ maxWidth: ONBOARDING_MAX_WIDTH }}>
        <OnboardingHeader
          activeIndex={onboarding.index}
          total={onboarding.total}
          onSkip={onboarding.skip}
        />
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <OnboardingSlideView slide={onboarding.slide} illustration={onboarding.illustration} />
        </ScrollView>
        <OnboardingFooter label={onboarding.actionLabel} onPress={onboarding.advance} />
      </View>
    </View>
  );
};

export default OnboardingPage;
