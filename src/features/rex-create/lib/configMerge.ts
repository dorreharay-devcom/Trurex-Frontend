import type {
  CategoryCreateConfig,
  CategoryQuestion,
  CategoryRatingDimension,
  CategorySubcategoryConfig,
  CategoryTagOption,
} from '~/features/rex-create/types/categoryCreateConfig';
import {
  mapSubcategoriesFromConfig,
  type RexSubcategoryOption,
} from '~/features/rex-create/lib/categories';
import { groupBy, uniqueBy } from '~/shared/lib/data/grouping';
import { isString } from '~/shared/lib/data/guards';

export function resolveSubcategoryForMerge(
  config: CategoryCreateConfig,
  subcategoryCode: string | null,
): CategorySubcategoryConfig | null {
  if (subcategoryCode) {
    return config.subcategories.find((s) => s.code === subcategoryCode) ?? null;
  }
  const [defaultSubcategory = null] = sortByOrder(config.subcategories);
  return defaultSubcategory;
}

type Ordered = { code: string; sort_order: number };

function byOrderThenCode(a: Ordered, b: Ordered): number {
  const byOrder = a.sort_order - b.sort_order;
  return byOrder !== 0 ? byOrder : a.code.localeCompare(b.code);
}

function sortByOrder<T extends Ordered>(items: T[]): T[] {
  return [...items].sort(byOrderThenCode);
}

function mergeKeyed<T extends Ordered>(categoryLevel: T[], subLevel: T[]): T[] {
  const byCode = new Map(
    [...sortByOrder(categoryLevel), ...sortByOrder(subLevel)].map(
      (item) => [item.code, item] as const,
    ),
  );
  return sortByOrder([...byCode.values()]);
}

export function mergeRatingDimensions(
  config: CategoryCreateConfig,
  subcategoryCode: string | null,
): CategoryRatingDimension[] {
  const sub = resolveSubcategoryForMerge(config, subcategoryCode);
  return mergeKeyed(config.rating_dimensions, sub?.rating_dimensions ?? []);
}

export function mergeQuestions(
  config: CategoryCreateConfig,
  subcategoryCode: string | null,
): CategoryQuestion[] {
  const sub = resolveSubcategoryForMerge(config, subcategoryCode);
  return mergeKeyed(config.questions, sub?.questions ?? []);
}

export function mergeTagOptions(
  config: CategoryCreateConfig,
  subcategoryCode: string | null,
): CategoryTagOption[] {
  const sub = resolveSubcategoryForMerge(config, subcategoryCode);
  return uniqueBy([...config.tag_options, ...(sub?.tag_options ?? [])], (tag) => tag.slug);
}

export type TagOptionsGroup = {
  groupTitle: string;
  tags: CategoryTagOption[];
};

function tagGroupTitle(tag: CategoryTagOption): string {
  return isString(tag.tag_group) ? tag.tag_group.trim() : '';
}

export function groupTagOptionsByTagGroup(tags: CategoryTagOption[]): TagOptionsGroup[] {
  return Array.from(groupBy(tags, tagGroupTitle), ([groupTitle, groupTags]) => ({
    groupTitle,
    tags: groupTags,
  }));
}

export function categoryRatingDimensionsOnly(
  config: CategoryCreateConfig,
): CategoryRatingDimension[] {
  return sortByOrder(config.rating_dimensions);
}

export function subcategoryRatingDimensionsOnly(
  config: CategoryCreateConfig,
  subcategoryCode: string | null,
): CategoryRatingDimension[] {
  if (!subcategoryCode) return [];
  const sub = config.subcategories.find((s) => s.code === subcategoryCode) ?? null;
  return sub ? sortByOrder(sub.rating_dimensions) : [];
}

export function categoryQuestionsOnly(config: CategoryCreateConfig): CategoryQuestion[] {
  return sortByOrder(config.questions);
}

export function subcategoryQuestionsOnly(
  config: CategoryCreateConfig,
  subcategoryCode: string | null,
): CategoryQuestion[] {
  if (!subcategoryCode) return [];
  const sub = config.subcategories.find((s) => s.code === subcategoryCode) ?? null;
  return sub ? sortByOrder(sub.questions) : [];
}

export type CreateConfigView = {
  mergedRatingDimensions: CategoryRatingDimension[];
  mergedQuestions: CategoryQuestion[];
  mergedTagOptions: CategoryTagOption[];
  categoryDimsOnly: CategoryRatingDimension[];
  subDimsOnly: CategoryRatingDimension[];
  categoryQsOnly: CategoryQuestion[];
  subQsOnly: CategoryQuestion[];
  subcategoryOptions: RexSubcategoryOption[];
  subcategoryLabel: string | null;
};

const EMPTY_CONFIG_VIEW: CreateConfigView = {
  mergedRatingDimensions: [],
  mergedQuestions: [],
  mergedTagOptions: [],
  categoryDimsOnly: [],
  subDimsOnly: [],
  categoryQsOnly: [],
  subQsOnly: [],
  subcategoryOptions: [],
  subcategoryLabel: null,
};

export function deriveConfigView(
  config: CategoryCreateConfig | null,
  subcategoryCode: string | null,
): CreateConfigView {
  if (!config) return EMPTY_CONFIG_VIEW;
  return {
    mergedRatingDimensions: mergeRatingDimensions(config, subcategoryCode),
    mergedQuestions: mergeQuestions(config, subcategoryCode),
    mergedTagOptions: mergeTagOptions(config, subcategoryCode),
    categoryDimsOnly: categoryRatingDimensionsOnly(config),
    subDimsOnly: subcategoryRatingDimensionsOnly(config, subcategoryCode),
    categoryQsOnly: categoryQuestionsOnly(config),
    subQsOnly: subcategoryQuestionsOnly(config, subcategoryCode),
    subcategoryOptions: config.subcategories.length
      ? mapSubcategoriesFromConfig(config.subcategories)
      : [],
    subcategoryLabel:
      config.subcategories.find((s) => s.code === subcategoryCode)?.display_name ?? null,
  };
}
