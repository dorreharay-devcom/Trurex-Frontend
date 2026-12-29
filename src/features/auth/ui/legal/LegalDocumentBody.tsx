import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { LegalDocumentContent } from '~/features/auth/config/legalDocuments';
import LegalSectionBody from '~/features/auth/ui/legal/LegalSectionBody';
import { webContainerStyle } from '~/shared/lib/ui/styles';

type Props = {
  document: LegalDocumentContent;
};

const LegalDocumentBody = ({ document }: Props) => (
  <ScrollView
    className="flex-1"
    contentContainerStyle={webContainerStyle}
    contentContainerClassName="gap-5 px-4 pb-16 pt-6"
    showsVerticalScrollIndicator={false}
  >
    <Text className="text-xs text-muted-foreground">Last updated {document.lastUpdated}</Text>

    {document.preamble.map((paragraph) => (
      <Text key={paragraph} className="text-sm leading-6 text-foreground">
        {paragraph}
      </Text>
    ))}

    {document.sections.map((section) => (
      <View key={section.title} className="gap-1">
        <Text className="text-sm font-bold text-foreground">{section.title}</Text>
        <LegalSectionBody body={section.body} />
      </View>
    ))}
  </ScrollView>
);

export default LegalDocumentBody;
