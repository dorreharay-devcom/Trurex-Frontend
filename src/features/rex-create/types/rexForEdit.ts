import type { RexVisibility } from '~/shared/config/rexVisibility';
import type { CategoryRatingRead } from '~/shared/types/categoryRating';
import type { RexVideo } from '~/shared/types/rexMedia';

export type RexForEditRow = {
  id: string;
  category_code: string;
  subcategory_code: string;
  place_id: string | null;
  place_name: string;
  brand_name: string | null;
  product_name: string | null;
  is_online_place: boolean;
  place_website_url: string | null;
  location_text: string | null;
  description: string | null;
  reason: string | null;
  review: string | null;
  score_value_for_money: number | null;
  must_know: string | null;
  category_ratings: Record<string, CategoryRatingRead>;
  question_answers: Record<string, string>;
  visibility: RexVisibility;
  circle_ids: string[];
  tag_slugs: string[];
  photo_paths: string[];
  videos: RexVideo[];
};
