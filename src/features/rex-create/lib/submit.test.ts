import { describe, expect, it, vi } from 'vitest';
import type { QueryClient } from '@tanstack/react-query';
import type { CreateConfigState } from '~/features/rex-create/hooks/useCategoryCreateConfig';
import type { CreateRecFlow } from '~/features/rex-create/hooks/useCreateRecWizard';
import { PUBLIC_CIRCLE_KEY } from '~/features/rex-create/lib/sharing';
import { REX_VISIBILITY } from '~/shared/config/rexVisibility';
import {
  buildCategoryRatingsPayload,
  buildCreateRexParams,
  buildQuestionAnswersPayload,
  createRexErrorMessage,
  findSubmitBlocker,
  invalidateRexQueries,
} from '~/features/rex-create/lib/submit';
import type { CategoryQuestion } from '~/features/rex-create/types/categoryCreateConfig';
import { SEARCH_MODE } from '~/features/rex-create/types/create';
import { PRODUCT_BRAND_SUBCATEGORY_CODE } from '~/features/wish-list/config/rexBridge';
import { AFTER_CREATE_FEED_KEYS } from '~/shared/lib/query/invalidateAfterRexWrite';

const CIRCLE = '550e8400-e29b-41d4-a716-446655440000';
const BROADER = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';
const PLACE = '7c9e6679-7425-40de-944b-e07fc1f90ae7';

function question(overrides: Partial<CategoryQuestion> = {}): CategoryQuestion {
  return {
    code: 'vibe',
    display_label: 'Vibe',
    description: null,
    type: 'select',
    max_length: null,
    is_required: false,
    sort_order: 0,
    options: [],
    ...overrides,
  };
}

type FlowFixture = {
  place?: Partial<CreateRecFlow['place']>;
  scorecard?: Partial<CreateRecFlow['scorecard']>;
  productBrand?: Partial<CreateRecFlow['productBrand']>;
  circles?: Partial<CreateRecFlow['circles']>;
  photos?: string[];
  videos?: CreateRecFlow['videos']['items'];
};

function flow(overrides: FlowFixture = {}): CreateRecFlow {
  return {
    place: {
      searchMode: SEARCH_MODE.select,
      selectedSearchPlace: {
        id: PLACE,
        source: 'database',
        title: ' Cafe Luna ',
        subtitle: '',
        categoryLabel: 'Food',
        categoryId: null,
      },
      manualName: '',
      onlineName: '',
      linkedPlaceId: PLACE,
      onlineWebsiteUrl: '',
      onlineLocationText: '',
      ...overrides.place,
    },
    scorecard: {
      questionAnswers: {},
      scoreReview: ' Great coffee ',
      scoreQuickTip: ' Go early ',
      selectedTagSlugs: ['cozy'],
      categoryRatings: { taste: 5, service: null },
      scoreValueForMoney: null,
      ...overrides.scorecard,
    },
    productBrand: { brandName: ' Acme ', productName: ' ', ...overrides.productBrand },
    circles: {
      privateRex: false,
      selectedCircleIds: new Set([PUBLIC_CIRCLE_KEY]),
      publicCircleId: null,
      ...overrides.circles,
    },
    photos: { paths: overrides.photos ?? [] },
    videos: { items: overrides.videos ?? [] },
  } as unknown as CreateRecFlow;
}

function config(overrides: Partial<CreateConfigState> = {}): CreateConfigState {
  return {
    categoryApiCode: 'food_drink',
    activeCreateConfig: { code: 'food_drink' },
    mergedQuestions: [],
    subcategoryCodeForMerge: null,
    showQuickTip: false,
    ...overrides,
  } as unknown as CreateConfigState;
}

describe('createRexErrorMessage', () => {
  it('explains an invalid circle', () => {
    expect(createRexErrorMessage('ERROR: Invalid circle ID abc')).toBe(
      'Select a valid sharing circle before posting.',
    );
  });

  it('trims the raw message, then falls back', () => {
    expect(createRexErrorMessage('  Place is closed  ')).toBe('Place is closed');
    expect(createRexErrorMessage('   ')).toBe('Something went wrong.');
    expect(createRexErrorMessage('', 'Could not post.')).toBe('Could not post.');
  });
});

describe('buildCategoryRatingsPayload', () => {
  it('drops unrated dimensions and keeps zero', () => {
    expect(buildCategoryRatingsPayload({ taste: 4, service: null, noise: 0 })).toEqual({
      taste: 4,
      noise: 0,
    });
    expect(buildCategoryRatingsPayload({})).toEqual({});
  });
});

describe('buildQuestionAnswersPayload', () => {
  it('trims text answers and keeps select answers', () => {
    expect(
      buildQuestionAnswersPayload(
        [question({ code: 'tip', type: 'text' }), question({ code: 'vibe', type: 'select' })],
        { tip: '  Ask for the patio  ', vibe: 'lively' },
      ),
    ).toEqual({ tip: 'Ask for the patio', vibe: 'lively' });
  });

  it('skips blank optional answers', () => {
    expect(
      buildQuestionAnswersPayload([question({ code: 'tip', type: 'text' }), question()], {
        tip: '   ',
      }),
    ).toEqual({});
  });

  it('throws for a blank required answer', () => {
    expect(() =>
      buildQuestionAnswersPayload([question({ is_required: true, display_label: 'Price' })], {
        vibe: ' ',
      }),
    ).toThrow('Please answer: Price');
  });
});

describe('findSubmitBlocker', () => {
  it('blocks when the category config is missing', () => {
    const blocker = {
      toast: 'error',
      title: 'Category unavailable',
      message:
        'Could not load category configuration. Check your connection and try again, or pick another category.',
    };
    expect(findSubmitBlocker(flow(), config({ categoryApiCode: null }))).toEqual(blocker);
    expect(findSubmitBlocker(flow(), config({ activeCreateConfig: null }))).toEqual(blocker);
  });

  it('asks for the first unanswered required question', () => {
    const mergedQuestions = [
      question({ code: 'tip', is_required: false, display_label: 'Tip' }),
      question({ code: 'price', is_required: true, display_label: 'Price' }),
    ];
    expect(
      findSubmitBlocker(
        flow({ scorecard: { questionAnswers: { price: '  ' } } }),
        config({ mergedQuestions }),
      ),
    ).toEqual({ toast: 'info', title: 'Almost there', message: 'Please answer: Price' });
    expect(
      findSubmitBlocker(
        flow({ scorecard: { questionAnswers: { price: '$$' } } }),
        config({ mergedQuestions }),
      ),
    ).toBeNull();
  });

  it('blocks sharing to circles that are not from the server', () => {
    expect(
      findSubmitBlocker(flow({ circles: { selectedCircleIds: new Set(['friends']) } }), config()),
    ).toEqual({
      toast: 'info',
      title: 'Circles',
      message:
        'Sharing to named circles requires account circle IDs from the server. Select Public only for now, or wire circle loading.',
    });
  });

  it('blocks posting without a sharing circle', () => {
    expect(
      findSubmitBlocker(flow({ circles: { selectedCircleIds: new Set() } }), config()),
    ).toEqual({
      toast: 'info',
      title: 'Circles',
      message: 'Select a sharing circle before posting.',
    });
  });

  it('allows private, public and real circle shares', () => {
    expect(
      findSubmitBlocker(
        flow({ circles: { privateRex: true, selectedCircleIds: new Set(['friends']) } }),
        config(),
      ),
    ).toBeNull();
    expect(findSubmitBlocker(flow(), config())).toBeNull();
    expect(
      findSubmitBlocker(
        flow({ circles: { selectedCircleIds: new Set([BROADER]), publicCircleId: BROADER } }),
        config(),
      ),
    ).toBeNull();
    expect(
      findSubmitBlocker(flow({ circles: { selectedCircleIds: new Set([CIRCLE]) } }), config()),
    ).toBeNull();
  });
});

describe('buildCreateRexParams', () => {
  it('builds a public rex for a selected place', () => {
    expect(
      buildCreateRexParams(
        flow(),
        config({ mergedQuestions: [question({ code: 'vibe' })] }),
        'food_drink',
      ),
    ).toEqual({
      p_category_code: 'food_drink',
      p_place_name: 'Cafe Luna',
      p_brand_name: null,
      p_product_name: null,
      p_review: 'Great coffee',
      p_must_know: null,
      p_visibility: REX_VISIBILITY.public,
      circle_ids: undefined,
      tag_names: ['cozy'],
      photo_paths: null,
      p_videos: [],
      p_linked_place_id: PLACE,
      p_is_online_place: false,
      p_place_website_url: null,
      p_location_text: null,
      p_category_ratings: { taste: 5 },
      p_question_answers: {},
      p_score_value_for_money: null,
      p_subcategory_code: undefined,
    });
  });

  it('builds an online product rex shared to circles', () => {
    const videos = [{ path: 'me/v1.mp4', thumbnail_path: 'me/v1.jpg' }];
    expect(
      buildCreateRexParams(
        flow({
          place: {
            searchMode: SEARCH_MODE.online,
            onlineName: ' Acme Store ',
            onlineWebsiteUrl: ' https://acme.example ',
            onlineLocationText: ' ',
          },
          scorecard: {
            scoreReview: ' ',
            questionAnswers: { tip: ' Buy two ' },
            scoreValueForMoney: 4,
          },
          circles: { selectedCircleIds: new Set([CIRCLE, 'friends']) },
          photos: ['me/p1.jpg'],
          videos,
        }),
        config({
          mergedQuestions: [question({ code: 'tip', type: 'text', is_required: true })],
          subcategoryCodeForMerge: PRODUCT_BRAND_SUBCATEGORY_CODE,
          showQuickTip: true,
        }),
        'retail_shopping',
      ),
    ).toEqual({
      p_category_code: 'retail_shopping',
      p_place_name: 'Acme Store',
      p_brand_name: 'Acme',
      p_product_name: null,
      p_review: null,
      p_must_know: 'Go early',
      p_visibility: REX_VISIBILITY.circles,
      circle_ids: [CIRCLE],
      tag_names: ['cozy'],
      photo_paths: ['me/p1.jpg'],
      p_videos: videos,
      p_linked_place_id: null,
      p_is_online_place: true,
      p_place_website_url: 'https://acme.example',
      p_location_text: null,
      p_category_ratings: { taste: 5 },
      p_question_answers: { tip: 'Buy two' },
      p_score_value_for_money: 4,
      p_subcategory_code: PRODUCT_BRAND_SUBCATEGORY_CODE,
    });
  });

  it('sends null for blank optional product and online fields', () => {
    const params = buildCreateRexParams(
      flow({
        place: { searchMode: SEARCH_MODE.online, onlineLocationText: ' Berlin ' },
        scorecard: { scoreQuickTip: ' ' },
        productBrand: { brandName: ' ', productName: ' Widget ' },
      }),
      config({ subcategoryCodeForMerge: PRODUCT_BRAND_SUBCATEGORY_CODE, showQuickTip: true }),
      'retail_shopping',
    );
    expect(params.p_place_name).toBe('Place');
    expect(params.p_brand_name).toBeNull();
    expect(params.p_product_name).toBe('Widget');
    expect(params.p_must_know).toBeNull();
    expect(params.p_place_website_url).toBeNull();
    expect(params.p_location_text).toBe('Berlin');
  });

  it('builds a private rex for a manual place without a linked place', () => {
    const params = buildCreateRexParams(
      flow({
        place: { searchMode: SEARCH_MODE.manual, manualName: ' ', linkedPlaceId: 'draft-place' },
        circles: { privateRex: true, selectedCircleIds: new Set([CIRCLE]) },
      }),
      config({ subcategoryCodeForMerge: 'coffee', showQuickTip: true }),
      'food_drink',
    );
    expect(params.p_place_name).toBe('Place');
    expect(params.p_visibility).toBe(REX_VISIBILITY.private);
    expect(params.circle_ids).toBeUndefined();
    expect(params.p_linked_place_id).toBeUndefined();
    expect(params.p_brand_name).toBeNull();
    expect(params.p_subcategory_code).toBe('coffee');
  });

  it('throws when a required answer is missing', () => {
    expect(() =>
      buildCreateRexParams(
        flow(),
        config({ mergedQuestions: [question({ is_required: true, display_label: 'Vibe' })] }),
        'food_drink',
      ),
    ).toThrow('Please answer: Vibe');
  });
});

describe('invalidateRexQueries', () => {
  function invalidatedKeys(editRexId: string | null) {
    const invalidateQueries = vi.fn<(filters: { queryKey: readonly unknown[] }) => Promise<void>>(
      async () => undefined,
    );
    invalidateRexQueries({ invalidateQueries } as unknown as QueryClient, editRexId);
    return invalidateQueries.mock.calls.map(([filters]) => filters.queryKey);
  }

  it('refreshes the feeds after a create', () => {
    const keys = invalidatedKeys(null);
    expect(keys).toEqual(expect.arrayContaining([...AFTER_CREATE_FEED_KEYS]));
    expect(keys.map((key) => key[0])).not.toContain('rexDetail');
    expect(keys.map((key) => key[0])).not.toContain('rexForEdit');
  });

  it('also refreshes the edited rex after an edit', () => {
    const keys = invalidatedKeys('rex-1');
    expect(keys).toEqual(expect.arrayContaining([...AFTER_CREATE_FEED_KEYS]));
    expect(keys).toContainEqual(['rexDetail', 'rex-1']);
    expect(keys).toContainEqual(['rexForEdit', 'rex-1']);
  });
});
