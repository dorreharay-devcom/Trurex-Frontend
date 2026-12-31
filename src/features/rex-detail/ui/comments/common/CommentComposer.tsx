import React from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { Reply, Send } from 'lucide-react-native';
import {
  Theme,
  textFieldCaretStyle,
  textFieldMultilineStyle,
  textFieldSingleLineStyle,
} from '~/shared/theme/Theme';
import { INPUT_FOCUS_RING_CLASS } from '~/shared/config/inputFocus';
import type { CommentComposerState } from '~/features/rex-detail/hooks/comments/useCommentComposer';
import { webNoOutline, cn } from '~/shared/lib/ui/styles';
import { isWeb } from '~/shared/lib/ui/platform';
import type { MentionAutocompleteState } from '~/features/mentions/hooks/useMentionAutocomplete';
import MentionSuggestionsList from '~/features/mentions/ui/MentionSuggestionsList';
import {
  COMMENT_COUNTER_VISIBLE_FROM,
  COMMENT_MAX_LENGTH,
} from '~/features/rex-detail/config/comments';

export type CommentComposerProps = {
  composer: CommentComposerState;
  composerAnchorRef?: React.RefObject<View | null>;
  onInputFocus?: () => void;
  mention?: MentionAutocompleteState;
};

const CommentComposer: React.FC<CommentComposerProps> = ({
  composer,
  composerAnchorRef,
  onInputFocus,
  mention,
}) => {
  const { text, setText, replyTo, posting, inputRef, post, cancelReply } = composer;
  const canSubmit = text.trim().length > 0 && !posting;

  return (
    <View ref={composerAnchorRef} collapsable={false} className="gap-2">
      {replyTo ? (
        <View className="flex-row items-center gap-2">
          <Reply size={12} color={Theme.colors.secondaryText} />
          <Text className="text-xs text-muted-foreground">Replying to a comment</Text>
          <Pressable onPress={cancelReply} accessibilityRole="button" className="active:opacity-70">
            <Text className="text-xs font-medium text-foreground">Cancel</Text>
          </Pressable>
        </View>
      ) : null}
      <View className="flex-row items-end gap-2">
        <TextInput
          ref={inputRef}
          value={text}
          onChangeText={setText}
          placeholder="Ask a question or leave a note..."
          placeholderTextColor={Theme.colors.secondaryText}
          className={`min-h-10 max-h-48 min-w-0 flex-1 rounded-xl border border-border/80 bg-border/40 px-3 py-2.5 text-sm text-foreground ${INPUT_FOCUS_RING_CLASS}`}
          style={[
            webNoOutline,
            textFieldCaretStyle,
            isWeb ? textFieldSingleLineStyle : textFieldMultilineStyle,
          ]}
          onFocus={onInputFocus}
          maxLength={COMMENT_MAX_LENGTH}
          multiline={!isWeb}
          submitBehavior="submit"
          underlineColorAndroid="transparent"
          selectionColor={Theme.colors.foreground}
          onSubmitEditing={() => void post()}
          editable={!posting}
          returnKeyType="send"
        />
        <View className={cn(!canSubmit && 'cursor-not-allowed')}>
          <Pressable
            onPress={() => {
              if (!canSubmit) return;
              void post();
            }}
            disabled={!canSubmit}
            hitSlop={{ top: 6, bottom: 6, right: 6 }}
            accessibilityRole="button"
            accessibilityLabel="Send comment"
            accessibilityState={{ disabled: !canSubmit }}
            className={cn(
              'h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/80',
              canSubmit
                ? 'cursor-pointer bg-primary active:opacity-90'
                : 'cursor-not-allowed bg-primary/40 opacity-40',
            )}
          >
            <Send size={16} color={Theme.colors.primaryForeground} />
          </Pressable>
        </View>
      </View>
      {text.length >= COMMENT_COUNTER_VISIBLE_FROM ? (
        <Text className="self-end pr-12 text-[10px] text-muted-foreground">
          {text.length}/{COMMENT_MAX_LENGTH}
        </Text>
      ) : null}
      {mention?.showDropdown ? (
        <MentionSuggestionsList
          candidates={mention.candidates}
          onSelect={mention.selectMention}
          onLoadMore={mention.loadMore}
          isLoadingMore={mention.isLoadingMore}
        />
      ) : null}
    </View>
  );
};

export default CommentComposer;
