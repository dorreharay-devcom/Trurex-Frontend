import type { CategorySubcategoryConfig } from '~/features/rex-create/types/categoryCreateConfig';

export type RexSubcategoryOption = {
  code: string;
  label: string;
  icon: string | null;
  ratingCount: number;
  questionCount: number;
};

export function mapSubcategoriesFromConfig(
  subcategories: CategorySubcategoryConfig[],
): RexSubcategoryOption[] {
  return subcategories.map((s) => ({
    code: s.code,
    label: s.display_name,
    icon: s.icon?.trim() || null,
    ratingCount: s.rating_dimensions.length,
    questionCount: s.questions.length,
  }));
}
