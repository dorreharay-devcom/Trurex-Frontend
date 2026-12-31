import type { Recommendation, RecommendationAuthor } from '~/shared/types/recommendation';
import {
  coerceStringList,
  firstBoolean,
  firstFiniteNumber,
  firstFiniteNumberInInclusiveRange,
  firstNonEmptyString,
  firstPositiveFiniteNumber,
  isHttpUrl,
  isPlainObject,
  optionalBoolean,
  optionalFiniteNumber,
  parseRelationshipStatus,
} from '~/shared/lib/data/guards';

function nonEmptyStringList(raw: unknown): string[] | null {
  const values = coerceStringList(raw);
  return values.length > 0 ? values : null;
}

export function withHandlePrefix(raw: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

function mapAuthor(row: Record<string, unknown>): RecommendationAuthor | null {
  const name = firstNonEmptyString(row, 'author_display_name', 'author_name', 'user_name') ?? '';
  const handle = withHandlePrefix(
    firstNonEmptyString(row, 'author_handle', 'author_username', 'handle'),
  );
  const avatar =
    firstNonEmptyString(
      row,
      'author_profile_picture_url',
      'author_avatar_url',
      'author_avatar',
      'avatar_url',
      'avatar',
      'profile_picture_url',
    ) ?? '';

  if (!name && !handle && !avatar) return null;
  const verified = firstBoolean(row, 'author_verified', 'is_author_verified');
  return { name, handle, avatar, verified };
}

function mapAuthorship(
  row: Record<string, unknown>,
): Pick<Recommendation, 'authorId' | 'authorRelationshipStatus'> {
  return {
    authorId: firstNonEmptyString(row, 'user_id', 'author_id', 'author_user_id') ?? undefined,
    authorRelationshipStatus: parseRelationshipStatus(row.author_relationship_status),
  };
}

function mapContent(row: Record<string, unknown>): Pick<Recommendation, 'title' | 'description'> {
  return {
    title: firstNonEmptyString(row, 'place_name', 'title') ?? '',
    description:
      firstNonEmptyString(row, 'review', 'description') ??
      firstNonEmptyString(row, 'must_know', 'quick_tip'),
  };
}

function mapCategory(
  row: Record<string, unknown>,
): Pick<Recommendation, 'categoryId' | 'category' | 'categoryIcon' | 'subcategoryCode'> {
  const categoryCode = firstNonEmptyString(row, 'category_code', 'category_id') ?? '';
  return {
    categoryId: categoryCode || 'all',
    category:
      firstNonEmptyString(row, 'category_name', 'category_display_name', 'category') ??
      categoryCode.replace(/_/g, ' '),
    categoryIcon: firstNonEmptyString(row, 'category_icon'),
    subcategoryCode: firstNonEmptyString(row, 'subcategory_code') ?? null,
  };
}

function mapMedia(
  row: Record<string, unknown>,
): Pick<Recommendation, 'image' | 'photoPath' | 'photoPaths' | 'photoCount' | 'placeholderColors'> {
  const photoPaths = coerceStringList(row.photo_paths ?? row.photoPaths);
  const [firstListedPhotoPath = null] = photoPaths;
  const photoPath = firstNonEmptyString(row, 'photo_path', 'photoPath') ?? firstListedPhotoPath;
  const photoCount = firstFiniteNumber(row, photoPaths.length, 'photo_count', 'photoCount');
  const imageField = firstNonEmptyString(row, 'image', 'photo_url');
  const image = imageField && isHttpUrl(imageField) ? imageField : null;

  return {
    image,
    photoPath,
    photoPaths: photoPaths.length > 0 ? photoPaths : undefined,
    photoCount,
    placeholderColors: nonEmptyStringList(row.placeholder_colors ?? row.placeholderColors),
  };
}

function mapPlace(
  row: Record<string, unknown>,
): Pick<
  Recommendation,
  'location' | 'locationText' | 'placeWebsiteUrl' | 'isOnlinePlace' | 'latitude' | 'longitude'
> {
  return {
    location: firstNonEmptyString(row, 'place_location') ?? undefined,
    locationText: firstNonEmptyString(row, 'location_text', 'locationText') ?? null,
    placeWebsiteUrl: firstNonEmptyString(row, 'place_website_url', 'placeWebsiteUrl') ?? null,
    isOnlinePlace: optionalBoolean(row, 'is_online_place', 'isOnlinePlace') ?? null,
    latitude: optionalFiniteNumber(row, 'latitude'),
    longitude: optionalFiniteNumber(row, 'longitude'),
  };
}

function mapScores(
  row: Record<string, unknown>,
): Pick<Recommendation, 'rating' | 'scoreValueForMoney'> {
  return {
    rating:
      firstPositiveFiniteNumber(row, 'overall_rating', 'overallRating', 'rating', 'avg_rating') ??
      null,
    scoreValueForMoney: firstFiniteNumberInInclusiveRange(
      row,
      1,
      5,
      'score_value_for_money',
      'scoreValueForMoney',
    ),
  };
}

function mapEngagement(
  row: Record<string, unknown>,
): Pick<Recommendation, 'likes' | 'comments' | 'saves' | 'isLiked' | 'isSaved'> {
  return {
    likes: firstFiniteNumber(row, 0, 'like_count', 'likes'),
    comments: firstFiniteNumber(row, 0, 'comment_count', 'comments'),
    saves: firstFiniteNumber(row, 0, 'save_count', 'saves'),
    isLiked: firstBoolean(row, 'liked_by_me', 'is_liked'),
    isSaved: firstBoolean(row, 'saved_by_me', 'is_saved'),
  };
}

export function recommendationStub(rexId: string): Recommendation {
  return {
    id: rexId,
    title: '',
    categoryId: 'all',
    category: '',
    createdAt: null,
    likes: 0,
    comments: 0,
    saves: 0,
    isLiked: false,
    isSaved: false,
  };
}

export function mapApiRowToRecommendation(row: unknown): Recommendation | null {
  if (!isPlainObject(row)) return null;

  const id = firstNonEmptyString(row, 'id', 'rex_id', 'rexId');
  if (!id) return null;

  return {
    id,
    ...mapAuthorship(row),
    ...mapContent(row),
    ...mapMedia(row),
    ...mapCategory(row),
    productName: firstNonEmptyString(row, 'product_name') ?? null,
    ...mapPlace(row),
    ...mapScores(row),
    tags: nonEmptyStringList(row.tag_names ?? row.tag_slugs ?? row.tags),
    savedAt: firstNonEmptyString(row, 'saved_at') ?? null,
    createdAt: firstNonEmptyString(row, 'created_at', 'createdAt'),
    user: mapAuthor(row),
    ...mapEngagement(row),
  };
}
