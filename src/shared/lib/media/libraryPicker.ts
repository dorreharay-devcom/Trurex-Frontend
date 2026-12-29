import type { ImagePickerAsset, ImagePickerOptions, MediaType } from 'expo-image-picker';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import { IMAGE_EMPTY_ERROR } from '~/shared/lib/media/photos/storageUpload';
import type { RexMediaKind } from '~/shared/types/rexMedia';

export type PickedLibraryAsset = {
  kind: RexMediaKind;
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
  dispose?: () => void;
};

export type LibrarySelection = {
  assets: PickedLibraryAsset[];
  exceededLimit: boolean;
};

const EMPTY_SELECTION: LibrarySelection = { assets: [], exceededLimit: false };

const PICKER_MEDIA_TYPES: Record<RexMediaKind, MediaType> = {
  photo: 'images',
  video: 'videos',
};

const WEB_ACCEPT: Record<RexMediaKind, string> = {
  photo: 'image/*,.heic,.heif,image/heic,image/heif,image/heic-sequence,image/heif-sequence',
  video: 'video/mp4,video/quicktime,.mp4,.mov',
};

const WEB_FALLBACK_NAME: Record<RexMediaKind, string> = {
  photo: 'photo.jpg',
  video: 'video.mp4',
};

export function buildLibraryPickerOptions(
  remainingSlots: number,
  kinds: readonly RexMediaKind[],
): ImagePickerOptions {
  const n = Math.max(1, remainingSlots);
  return {
    mediaTypes: kinds.map((kind) => PICKER_MEDIA_TYPES[kind]),
    allowsMultipleSelection: n > 1,
    selectionLimit: n,
    quality: 0.85,
    presentationStyle: ImagePicker.UIImagePickerPresentationStyle.FULL_SCREEN,
    preferredAssetRepresentationMode:
      ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
  };
}

function isVideoFile(file: File): boolean {
  return file.type.startsWith('video/') || /\.(mp4|mov)$/i.test(file.name);
}

function mimeFromFile(file: File): string | null {
  if (file.type.trim().length > 0) return file.type;
  if (/\.(heic|heif)$/i.test(file.name)) return 'image/heic';
  if (/\.jpe?g$/i.test(file.name)) return 'image/jpeg';
  if (/\.png$/i.test(file.name)) return 'image/png';
  if (/\.webp$/i.test(file.name)) return 'image/webp';
  if (/\.mp4$/i.test(file.name)) return 'video/mp4';
  if (/\.mov$/i.test(file.name)) return 'video/quicktime';
  return null;
}

function webAssetFromFile(file: File): PickedLibraryAsset {
  const kind: RexMediaKind = isVideoFile(file) ? 'video' : 'photo';
  const uri = URL.createObjectURL(file);
  return {
    kind,
    uri,
    fileName: file.name || WEB_FALLBACK_NAME[kind],
    mimeType: mimeFromFile(file),
    dispose: () => URL.revokeObjectURL(uri),
  };
}

function nativeAsset(asset: ImagePickerAsset): PickedLibraryAsset {
  return {
    kind: asset.type === 'video' ? 'video' : 'photo',
    uri: asset.uri,
    fileName: asset.fileName,
    mimeType: asset.mimeType,
  };
}

function pickWebLibraryAssets(
  remainingSlots: number,
  kinds: readonly RexMediaKind[],
): Promise<LibrarySelection> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = kinds.map((kind) => WEB_ACCEPT[kind]).join(',');
    input.multiple = remainingSlots > 1;
    input.style.display = 'none';

    const cleanup = () => {
      input.remove();
    };

    input.onchange = () => {
      const picked = Array.from(input.files ?? []);
      const files = picked.slice(0, remainingSlots);
      if (files.some((file) => file.size === 0)) {
        cleanup();
        reject(new Error(IMAGE_EMPTY_ERROR));
        return;
      }

      cleanup();
      resolve({
        assets: files.map(webAssetFromFile),
        exceededLimit: picked.length > files.length,
      });
    };

    input.oncancel = () => {
      cleanup();
      resolve(EMPTY_SELECTION);
    };

    document.body.appendChild(input);
    input.click();
  });
}

export async function pickLibraryAssets(
  remainingSlots: number,
  kinds: readonly RexMediaKind[] = ['photo'],
): Promise<LibrarySelection> {
  const n = Math.max(1, remainingSlots);

  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    return pickWebLibraryAssets(n, kinds);
  }

  const result = await ImagePicker.launchImageLibraryAsync(buildLibraryPickerOptions(n, kinds));
  if (result.canceled || !result.assets?.length) return EMPTY_SELECTION;

  return {
    assets: result.assets.slice(0, n).map(nativeAsset),
    exceededLimit: result.assets.length > n,
  };
}
