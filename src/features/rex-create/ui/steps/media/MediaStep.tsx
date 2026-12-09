import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import type { CreateRecFlow } from '~/features/rex-create/hooks/useCreateRecWizard';
import { MediaUploadGrid } from '~/features/rex-create/ui/MediaUploadGrid';
import CreateStepTitle from '../../CreateStepTitle';
import { CREATE_REC_STEP_INNER } from '~/features/rex-create/config/layout';

type Props = {
  flow: CreateRecFlow;
};

function MediaStep({ flow }: Props) {
  return (
    <ScrollView
      className="flex-1"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center pb-36"
    >
      <View className={`${CREATE_REC_STEP_INNER} gap-6`}>
        <View className="items-center gap-2">
          <CreateStepTitle>Add media</CreateStepTitle>
          <Text className="text-center text-sm text-muted-foreground">
            Show others what makes this place special.
          </Text>
        </View>

        <MediaUploadGrid
          photos={flow.photos.paths}
          onPhotosChange={flow.photos.setPaths}
          videos={{ items: flow.videos.items, onChange: flow.videos.setItems }}
          uploads={flow.mediaUploads}
        />
      </View>
    </ScrollView>
  );
}

export default MediaStep;
