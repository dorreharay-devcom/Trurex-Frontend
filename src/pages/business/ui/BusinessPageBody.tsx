import React, { type ReactNode } from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { OverlayModal } from '~/shared/ui/overlay/OverlayModal';
import { useOverlaySheetPresentation } from '~/shared/hooks/useOverlaySheetPresentation';
import type { BusinessPageState } from '~/pages/business/hooks/useBusinessPage';
import { DetailTopBar } from '~/features/rex-detail/ui/common/DetailHeader';
import BusinessPageContent from '~/features/business/ui/BusinessPageContent';
import BusinessPageContentSkeleton from '~/features/business/ui/BusinessPageContentSkeleton';
import PlaceClaimCta from '~/features/business-account/ui/claim/PlaceClaimCta';

type Props = {
  page: BusinessPageState;
  onBack: () => void;
  onOpenRex: (rexId: string) => void;
};

function PageScroll({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      className="flex-1 w-full"
      contentContainerClassName="w-full px-4 py-4"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

function BusinessPageBody({ page, onBack, onOpenRex }: Props) {
  const { ref, summary } = page;
  const { height: windowHeight } = useWindowDimensions();
  const { sheetTranslateY, handleClose } = useOverlaySheetPresentation({
    visible: true,
    windowHeight,
    onClose: onBack,
  });

  const content = (() => {
    if (!ref || summary.isError) {
      return (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-center text-foreground">Couldn&apos;t load this business.</Text>
        </View>
      );
    }

    if (summary.isPending || !summary.data?.is_visible_business_page) {
      return (
        <PageScroll>
          <BusinessPageContentSkeleton />
        </PageScroll>
      );
    }

    const data = summary.data;

    return (
      <PageScroll>
        <BusinessPageContent
          summary={data}
          page={page}
          onOpenRex={onOpenRex}
          footer={<PlaceClaimCta summary={data} />}
        />
      </PageScroll>
    );
  })();

  return (
    <OverlayModal embedded onRequestClose={handleClose} contentTranslateY={sheetTranslateY}>
      <View className="flex-1 min-h-0 flex-col">
        <DetailTopBar onBack={handleClose} title="Business Page" />
        {content}
      </View>
    </OverlayModal>
  );
}

export default BusinessPageBody;
