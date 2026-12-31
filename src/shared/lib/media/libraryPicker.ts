import type { ImagePickerAsset, ImagePickerOptions, MediaType } from 'expo-image-picker';
import * as ImagePicker from 'expo-image-picker';
import { IMAGE_EMPTY_ERROR } from '~/shared/lib/media/photos/storageUpload';
import { canUseDOM } from '~/shared/lib/ui/platform';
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

const MIME_BY_EXTENSION = new Map([
  ['heic', 'image/heic'],
  ['heif', 'image/heic'],
  ['jpg', 'image/jpeg'],
  ['jpeg', 'image/jpeg'],
  ['png', 'image/png'],
  ['webp', 'image/webp'],
  ['mp4', 'video/mp4'],
  ['mov', 'video/quicktime'],
]);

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
    preferredAssetRepresentationMode:
      ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Compatible,
  };
}

function fileExtension(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot < 0 ? '' : name.slice(dot + 1).toLowerCase();
}

function mimeFromFileName(name: string): string | null {
  return MIME_BY_EXTENSION.get(fileExtension(name)) ?? null;
}

function isVideoMime(mime: string | null): boolean {
  return mime?.startsWith('video/') ?? false;
}

function isVideoFile(file: File): boolean {
  return isVideoMime(file.type) || isVideoMime(mimeFromFileName(file.name));
}

function mimeFromFile(file: File): string | null {
  return file.type.trim() ? file.type : mimeFromFileName(file.name);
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

  if (canUseDOM()) {
    return pickWebLibraryAssets(n, kinds);
  }

  const result = await ImagePicker.launchImageLibraryAsync(buildLibraryPickerOptions(n, kinds));
  if (result.canceled || !result.assets?.length) return EMPTY_SELECTION;

  return {
    assets: result.assets.slice(0, n).map(nativeAsset),
    exceededLimit: result.assets.length > n,
  };
}
