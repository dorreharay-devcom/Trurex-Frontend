import React from 'react';
import { Text, View } from 'react-native';
import type { RelationshipStatus } from '~/features/profile/types/profile';
import { RELATIONSHIP_STATUS } from '~/shared/config/relationshipStatus';
import { Theme } from '~/shared/theme/Theme';
import { VerifiedBadge } from '~/shared/ui/primitives/VerifiedBadge';

const NAME_BADGE_GAP = '\u00A0';

type Props = {
  displayName: string;
  handle: string;
  relationshipStatus: RelationshipStatus;
  verified?: boolean;
  business?: boolean;
  tierBadge?: React.ReactNode;
};

function RelationshipBadge({ status }: { status: RelationshipStatus }) {
  if (!status || status === RELATIONSHIP_STATUS.blocking) return null;
  const trusted = status === RELATIONSHIP_STATUS.trusted;
  return (
    <View
      className="rounded-full px-1.5 py-0.5"
      style={{
        backgroundColor: trusted ? Theme.colors.primary : Theme.colors.secondary,
      }}
    >
      <Text
        className="text-[10px] font-bold uppercase"
        style={{
          color: trusted ? Theme.colors.primaryForeground : Theme.colors.secondaryForeground,
        }}
      >
        {status.replace('_', ' ')}
      </Text>
    </View>
  );
}

const ProfileHeaderIdentity = ({
  displayName,
  handle,
  relationshipStatus,
  verified = false,
  business = false,
  tierBadge,
}: Props) => (
  <View className="min-w-0 flex-1 gap-0.5">
    <Text
      accessibilityRole="header"
      className="text-xl font-bold text-foreground"
      numberOfLines={2}
    >
      {displayName}
      {verified ? (
        <Text>
          {NAME_BADGE_GAP}
          <VerifiedBadge size={18} business={business} />
        </Text>
      ) : null}
    </Text>
    <View className="flex-row items-center gap-1.5">
      {handle ? (
        <Text className="shrink text-sm text-muted-foreground" numberOfLines={1}>
          {handle}
        </Text>
      ) : null}
      <RelationshipBadge status={relationshipStatus} />
    </View>
    {tierBadge ? <View className="mt-1 self-start">{tierBadge}</View> : null}
  </View>
);

export default ProfileHeaderIdentity;
