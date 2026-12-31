import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SUGGESTION_RELATIONSHIP } from '~/features/circles/config/peopleSuggestions';
import { usePeopleSuggestions } from '~/features/circles/hooks/data/usePeopleSuggestions';
import PeopleYouMayKnowCard from '~/features/circles/ui/people/PeopleYouMayKnowCard';
import PeopleYouMayKnowSkeleton from '~/features/circles/ui/people/PeopleYouMayKnowSkeleton';
import QueryErrorState from '~/shared/ui/query/QueryErrorState';
import { webCardStyle } from '~/shared/lib/ui/styles';

const CARD_STYLE = { width: 152 };

type Props = {
  enabled: boolean;
  onUserPress?: (userId: string) => void;
  embedInFeed?: boolean;
};

const PeopleYouMayKnowSection = ({ enabled, onUserPress, embedInFeed = false }: Props) => {
  const people = usePeopleSuggestions(enabled);

  const showSkeleton = people.isLoading && people.suggestions.length === 0;
  const isEmpty = !people.isError && !showSkeleton && people.suggestions.length === 0;

  if (embedInFeed && isEmpty) return null;

  return (
    <View
      className={
        embedInFeed ? 'mb-4 overflow-hidden px-4' : 'mt-10 w-full max-w-full overflow-hidden'
      }
      style={embedInFeed ? webCardStyle : undefined}
    >
      <Text accessibilityRole="header" className="mb-3 text-base font-semibold text-foreground">
        People you might know
      </Text>

      {people.isError ? (
        <QueryErrorState
          compact
          title="Couldn't load suggestions"
          onRetry={() => void people.refetch()}
        />
      ) : null}

      {!people.isError && showSkeleton && <PeopleYouMayKnowSkeleton cardStyle={CARD_STYLE} />}

      {!people.isError && isEmpty && (
        <Text className="text-center text-sm text-muted-foreground">No suggestions right now.</Text>
      )}

      {!people.isError && !showSkeleton && people.suggestions.length > 0 && (
        <ScrollView
          horizontal
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          style={{ width: '100%' }}
          contentContainerStyle={{
            flexDirection: 'row',
            alignItems: 'stretch',
            gap: 12,
            paddingBottom: 4,
            paddingRight: 8,
          }}
        >
          {people.suggestions.map((suggestion) => (
            <PeopleYouMayKnowCard
              key={suggestion.candidate_user_id}
              cardStyle={CARD_STYLE}
              suggestion={suggestion}
              isFollowing={suggestion.relationship_status === SUGGESTION_RELATIONSHIP.following}
              dismissPending={people.isDismissing(suggestion.candidate_user_id)}
              followPending={people.isFollowPending(suggestion.candidate_user_id)}
              onDismiss={() => people.dismiss(suggestion.candidate_user_id)}
              onFollow={() => people.follow(suggestion.candidate_user_id)}
              onUserPress={onUserPress}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default PeopleYouMayKnowSection;
