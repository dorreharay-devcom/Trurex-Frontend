import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Check, Copy, Share2 } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';
import PrimaryActionButton from '~/shared/ui/primitives/PrimaryActionButton';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';
import { Theme } from '~/shared/theme/Theme';
import { toastSuccess } from '~/shared/lib/appToast';

const COPIED_RESET_MS = 2000;

type Props = {
  code: string | null;
  loading: boolean;
  onShare: () => void;
};

function ReferralCodeCard({ code, loading, onShare }: Props) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    if (!code) return;
    await Clipboard.setStringAsync(code);
    toastSuccess('Code copied!');
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_RESET_MS);
  };

  if (!code) {
    return loading ? (
      <View className="gap-3">
        <Skeleton className="h-[120px] rounded-2xl bg-border/40" />
        <Skeleton className="h-12 rounded-xl bg-border/40" />
      </View>
    ) : (
      <Text className="text-center text-sm text-muted-foreground">
        Your code is being set up — check back soon.
      </Text>
    );
  }

  return (
    <View className="gap-3">
      <Pressable
        onPress={() => void copyCode()}
        accessibilityRole="button"
        accessibilityLabel={`Copy referral code ${code}`}
        className="items-center gap-1.5 rounded-2xl border-2 border-dashed border-primary bg-card px-4 py-5 active:opacity-80"
      >
        <Text className="text-[11px] font-semibold uppercase tracking-[2px] text-muted-foreground">
          Your code
        </Text>
        <Text className="font-display text-3xl tracking-widest text-foreground">{code}</Text>
        <View className="flex-row items-center gap-1">
          {copied ? (
            <Check size={13} color={Theme.colors.accentForeground} />
          ) : (
            <Copy size={13} color={Theme.colors.secondaryText} />
          )}
          <Text className="text-xs text-muted-foreground">{copied ? 'Copied' : 'Tap to copy'}</Text>
        </View>
      </Pressable>

      <PrimaryActionButton icon={Share2} label="Share invite" onPress={onShare} />
    </View>
  );
}

export default ReferralCodeCard;
