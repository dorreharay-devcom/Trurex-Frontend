import React from 'react';
import { useRouter } from 'expo-router';
import MapPage from '~/pages/map';
import { useSetMapPinSheetOpen } from '~/pages/home/ui/addRexFabChrome';
import { openRecommendation } from '~/shared/lib/navigation/createRex';
import { TAB } from '~/shared/config/mainTabs';

export default function MapScreen() {
  const router = useRouter();
  const setMapPinSheetOpen = useSetMapPinSheetOpen();
  return (
    <MapPage
      onRecommendationPress={(rec) => openRecommendation(router, rec, TAB.map)}
      onRexSheetOpenChange={setMapPinSheetOpen}
    />
  );
}
