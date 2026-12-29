import type { RexVideo } from '~/shared/types/rexMedia';

export type WishListItemRow = {
  id: string;
  brand_name: string;
  product_name: string | null;
  size: string | null;
  colour: string | null;
  note: string | null;
  tags: string[];
  photo_paths: string[];
  videos: RexVideo[];
  source_rex_id: string | null;
  source_rex_place_name?: string | null;
  source_rex_review?: string | null;
  created_at: string;
  updated_at?: string;
};

export type AddToWishListParams = {
  brandName: string;
  productName?: string | null;
  size?: string | null;
  colour?: string | null;
  note?: string | null;
  tags?: string[];
  photoPaths?: string[];
  videos?: RexVideo[];
  sourceRexId?: string | null;
};

export type UpdateWishListItemParams = {
  id: string;
  brandName: string;
  productName: string | null;
  size: string | null;
  colour: string | null;
  note: string | null;
  tags: string[];
  photoPaths: string[];
  videos?: RexVideo[];
};

export type WishListListParams = {
  limit?: number;
  offset?: number;
};

export type ProductBrandRexRow = {
  id: string;
  author_id: string;
  author_handle: string | null;
  author_display_name: string;
  author_avatar_url: string | null;
  author_verified: boolean;
  brand_name: string;
  product_name: string | null;
  review: string | null;
  score_value_for_money: number | null;
  question_answers: Record<string, unknown>;
  photo_paths: string[];
  created_at: string;
};

export type ProductBrandRexesParams = {
  search?: string | null;
  limit?: number;
  offset?: number;
};
