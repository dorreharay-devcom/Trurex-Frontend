import React from 'react';
import { Image } from 'expo-image';
import { useSignedStorageUrl } from '~/shared/hooks/useSignedStorageUrl';
import { Skeleton } from '~/shared/ui/primitives/Skeleton';

type Props = {
  bucket: string;
  path: string;
  size: number;
};

export function SignedRexThumb({ bucket, path, size }: Props) {
  const { uri, loading } = useSignedStorageUrl(bucket, path);

  if (loading || !uri) {
    return <Skeleton className="rounded-xl bg-border/40" style={{ width: size, height: size }} />;
  }

  return (
    <Image
      source={{ uri }}
      style={{ width: size, height: size, borderRadius: 12 }}
      contentFit="cover"
      transition={120}
    />
  );
}
