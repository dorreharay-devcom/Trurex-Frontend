export type RexVideo = {
  path: string;
  thumbnail_path: string;
};

export type RexMediaItem =
  | { kind: 'photo'; path: string }
  | { kind: 'video'; path: string; thumbnailPath: string };

export type RexMediaKind = RexMediaItem['kind'];
