import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { WishListWizardFlow } from '~/features/wish-list/hooks/create/useWishListItemWizard';
import { MediaUploadGrid } from '~/features/rex-create/ui/MediaUploadGrid';
import StepTitle from '~/shared/ui/layout/StepTitle';
import { MODAL_BODY_CLASS } from '~/shared/config/layout';
import { REX_IMAGES_BUCKET } from '~/shared/config/app';
import { WISH_LIST_MAX_MEDIA } from '~/features/wish-list/config/media';

type Props = {
  flow: WishListWizardFlow;
};

function PhotoStep({ flow }: Props) {
  return (
    <ScrollView
      className="flex-1"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center pb-36"
    >
      <View className={`${MODAL_BODY_CLASS} gap-6`}>
        <View className="items-center gap-2">
          <StepTitle>Add photos or videos</StepTitle>
          <Text className="text-center text-sm text-muted-foreground">
            Optional, up to {WISH_LIST_MAX_MEDIA}. They help you remember exactly what you want.
          </Text>
        </View>

        <MediaUploadGrid
          bucket={REX_IMAGES_BUCKET}
          maxItems={WISH_LIST_MAX_MEDIA}
          photos={flow.photoPaths}
          onPhotosChange={flow.setPhotoPaths}
          videos={{ items: flow.videos, onChange: flow.setVideos }}
          uploads={flow.mediaUploads}
        />
      </View>
    </ScrollView>
  );
}

export default PhotoStep;
