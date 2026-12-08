import { describe, expect, it } from 'vitest';
import { groupTagOptionsByTagGroup, mergeTagOptions } from '~/features/rex-create/lib/configMerge';
import type {
  CategoryCreateConfig,
  CategoryTagOption,
} from '~/features/rex-create/types/categoryCreateConfig';

function tag(slug: string, tag_group: string | null = null): CategoryTagOption {
  return { slug, label: slug, tag_group };
}

function config(
  tag_options: CategoryTagOption[],
  subTagOptions: CategoryTagOption[] = [],
): CategoryCreateConfig {
  return {
    code: 'food',
    display_name: 'Food',
    questions: [],
    rating_dimensions: [],
    tag_options,
    subcategories: [
      {
        code: 'cafe',
        display_name: 'Cafe',
        icon: null,
        sort_order: 0,
        questions: [],
        rating_dimensions: [],
        tag_options: subTagOptions,
      },
    ],
  };
}

describe('mergeTagOptions', () => {
  it('keeps the backend order, category tags before subcategory tags', () => {
    const merged = mergeTagOptions(config([tag('zesty'), tag('airy')], [tag('mild')]), 'cafe');
    expect(merged.map((t) => t.slug)).toEqual(['zesty', 'airy', 'mild']);
  });

  it('keeps the first tag when a slug repeats', () => {
    const merged = mergeTagOptions(
      config([tag('cosy', 'Vibe')], [tag('cosy', 'Other'), tag('loud')]),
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
