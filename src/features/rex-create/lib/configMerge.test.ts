import { describe, expect, it } from 'vitest';
import {
  categoryQuestionsOnly,
  categoryRatingDimensionsOnly,
  deriveConfigView,
  groupTagOptionsByTagGroup,
  mergeQuestions,
  mergeRatingDimensions,
  mergeTagOptions,
  resolveSubcategoryForMerge,
  subcategoryQuestionsOnly,
  subcategoryRatingDimensionsOnly,
} from '~/features/rex-create/lib/configMerge';
import type {
  CategoryCreateConfig,
  CategoryQuestion,
  CategoryRatingDimension,
  CategorySubcategoryConfig,
  CategoryTagOption,
} from '~/features/rex-create/types/categoryCreateConfig';

function tag(slug: string, tag_group: string | null = null): CategoryTagOption {
  return { slug, label: slug, tag_group };
}

function dimension(
  code: string,
  sort_order: number,
  display_label = code,
): CategoryRatingDimension {
  return { code, display_label, description: null, show_toggle: false, sort_order };
}

function question(code: string, sort_order: number): CategoryQuestion {
  return {
    code,
    display_label: code,
    description: null,
    type: 'select',
    max_length: null,
    is_required: false,
    sort_order,
    options: [],
  };
}

function subcategory(
  code: string,
  sort_order: number,
  parts: Partial<CategorySubcategoryConfig> = {},
): CategorySubcategoryConfig {
  return {
    code,
    display_name: `${code} label`,
    icon: null,
    sort_order,
    questions: [],
    rating_dimensions: [],
    tag_options: [],
    ...parts,
  };
}

function createConfig(parts: Partial<CategoryCreateConfig> = {}): CategoryCreateConfig {
  return {
    code: 'food',
    display_name: 'Food',
    questions: [],
    rating_dimensions: [],
    tag_options: [],
    subcategories: [],
    ...parts,
  };
}

const codes = (items: readonly { code: string }[]) => items.map((item) => item.code);

const food = createConfig({
  rating_dimensions: [dimension('taste', 2), dimension('value', 1), dimension('service', 2)],
  questions: [question('budget', 1), question('party', 0)],
  subcategories: [
    subcategory('cafe', 1, {
      rating_dimensions: [dimension('coffee', 0), dimension('taste', 3, 'Cafe taste')],
      questions: [question('wifi', 2)],
    }),
    subcategory('bakery', 0, { icon: ' 🥐 ', rating_dimensions: [dimension('crust', 1)] }),
  ],
});

describe('resolveSubcategoryForMerge', () => {
  it('finds the chosen subcategory and nothing for an unknown code', () => {
    expect(resolveSubcategoryForMerge(food, 'cafe')?.code).toBe('cafe');
    expect(resolveSubcategoryForMerge(food, 'deli')).toBeNull();
  });

  it('falls back to the first subcategory by order when none is chosen', () => {
    expect(resolveSubcategoryForMerge(food, null)?.code).toBe('bakery');
    expect(resolveSubcategoryForMerge(createConfig(), null)).toBeNull();
  });
});

describe('mergeRatingDimensions', () => {
  it('lets the subcategory override a category dimension and sorts by order then code', () => {
    const merged = mergeRatingDimensions(food, 'cafe');
    expect(codes(merged)).toEqual(['coffee', 'value', 'service', 'taste']);
    expect(merged.find((d) => d.code === 'taste')?.display_label).toBe('Cafe taste');
  });

  it('merges the default subcategory when none is chosen', () => {
    expect(codes(mergeRatingDimensions(food, null))).toEqual([
      'crust',
      'value',
      'service',
      'taste',
    ]);
  });

  it('keeps only category dimensions for an unknown subcategory', () => {
    expect(codes(mergeRatingDimensions(food, 'deli'))).toEqual(['value', 'service', 'taste']);
  });
});

describe('mergeQuestions', () => {
  it('appends subcategory questions in order', () => {
    expect(codes(mergeQuestions(food, 'cafe'))).toEqual(['party', 'budget', 'wifi']);
  });
});

describe('mergeTagOptions', () => {
  const cafeTags = (category: CategoryTagOption[], cafe: CategoryTagOption[]) =>
    createConfig({
      tag_options: category,
      subcategories: [subcategory('cafe', 0, { tag_options: cafe })],
    });

  it('keeps the backend order, category tags before subcategory tags', () => {
    const merged = mergeTagOptions(cafeTags([tag('zesty'), tag('airy')], [tag('mild')]), 'cafe');
    expect(merged.map((t) => t.slug)).toEqual(['zesty', 'airy', 'mild']);
  });

  it('keeps the first tag when a slug repeats', () => {
    const merged = mergeTagOptions(
      cafeTags([tag('cosy', 'Vibe')], [tag('cosy', 'Other'), tag('loud')]),
      'cafe',
    );
    expect(merged).toEqual([tag('cosy', 'Vibe'), tag('loud')]);
  });
});

describe('groupTagOptionsByTagGroup', () => {
  it('orders groups and their tags as the backend sent them', () => {
    const groups = groupTagOptionsByTagGroup([
      tag('quiet', 'Vibe'),
      tag('loose'),
      tag('pricey', 'Value'),
      tag('cosy', 'Vibe'),
    ]);
    expect(groups.map((g) => [g.groupTitle, g.tags.map((t) => t.slug)])).toEqual([
      ['Vibe', ['quiet', 'cosy']],
      ['', ['loose']],
      ['Value', ['pricey']],
    ]);
  });

  it('treats blank group names as ungrouped', () => {
    const groups = groupTagOptionsByTagGroup([tag('a', '  '), tag('b', null), tag('c', ' Vibe ')]);
    expect(groups.map((g) => [g.groupTitle, g.tags.map((t) => t.slug)])).toEqual([
      ['', ['a', 'b']],
      ['Vibe', ['c']],
    ]);
  });
});

describe('category and subcategory slices', () => {
  it('sorts the category-level dimensions and questions', () => {
    expect(codes(categoryRatingDimensionsOnly(food))).toEqual(['value', 'service', 'taste']);
    expect(codes(categoryQuestionsOnly(food))).toEqual(['party', 'budget']);
  });

  it('returns the chosen subcategory slice only', () => {
    expect(codes(subcategoryRatingDimensionsOnly(food, 'cafe'))).toEqual(['coffee', 'taste']);
    expect(codes(subcategoryQuestionsOnly(food, 'cafe'))).toEqual(['wifi']);
  });

  it('returns nothing without a known subcategory', () => {
    expect(subcategoryRatingDimensionsOnly(food, null)).toEqual([]);
    expect(subcategoryRatingDimensionsOnly(food, 'deli')).toEqual([]);
    expect(subcategoryQuestionsOnly(food, null)).toEqual([]);
    expect(subcategoryQuestionsOnly(food, 'deli')).toEqual([]);
  });
});

describe('deriveConfigView', () => {
  it('is empty until a config arrives', () => {
    expect(deriveConfigView(null, 'cafe')).toEqual({
      mergedRatingDimensions: [],
      mergedQuestions: [],
      mergedTagOptions: [],
      categoryDimsOnly: [],
      subDimsOnly: [],
      categoryQsOnly: [],
      subQsOnly: [],
      subcategoryOptions: [],
      subcategoryLabel: null,
    });
  });

  it('derives every slice for the chosen subcategory', () => {
    const view = deriveConfigView(food, 'cafe');
    expect(codes(view.mergedRatingDimensions)).toEqual(['coffee', 'value', 'service', 'taste']);
    expect(codes(view.mergedQuestions)).toEqual(['party', 'budget', 'wifi']);
    expect(codes(view.categoryDimsOnly)).toEqual(['value', 'service', 'taste']);
    expect(codes(view.subDimsOnly)).toEqual(['coffee', 'taste']);
    expect(codes(view.categoryQsOnly)).toEqual(['party', 'budget']);
    expect(codes(view.subQsOnly)).toEqual(['wifi']);
    expect(view.subcategoryLabel).toBe('cafe label');
    expect(view.subcategoryOptions).toEqual([
      { code: 'cafe', label: 'cafe label', icon: null, ratingCount: 2, questionCount: 1 },
      { code: 'bakery', label: 'bakery label', icon: '🥐', ratingCount: 1, questionCount: 0 },
    ]);
  });

  it('has no subcategory options or label for a flat category', () => {
    const view = deriveConfigView(createConfig(), 'cafe');
    expect(view.subcategoryOptions).toEqual([]);
    expect(view.subcategoryLabel).toBeNull();
  });
});
