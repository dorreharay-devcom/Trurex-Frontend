import type { SignedStorageImageProps } from '~/shared/types/signedStorageImage';

export type ViewerPhoto = Pick<SignedStorageImageProps, 'storagePath' | 'remoteUri'>;

export type PhotoStep = -1 | 1;

export type ZoomState = { scale: number; x: number; y: number };
