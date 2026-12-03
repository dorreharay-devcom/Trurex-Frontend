import type { SignedStorageImageProps } from '~/shared/types/signedStorageImage';

export type ViewerPhoto = Pick<SignedStorageImageProps, 'storagePath' | 'remoteUri'>;

export type PhotoStep = -1 | 1;
