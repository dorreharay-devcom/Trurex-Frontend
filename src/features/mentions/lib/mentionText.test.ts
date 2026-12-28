import { describe, expect, it } from 'vitest';
import {
  extractActiveMentionQuery,
  insertMentionIntoText,
  pruneStaleMentions,
  splitBodyByMentions,
  uniqueTaggedUserIds,
} from '~/features/mentions/lib/mentionText';

const ann = { userId: 'u-ann', handle: 'ann' };
const bob = { userId: 'u-bob', handle: 'bob' };

describe('extractActiveMentionQuery', () => {
  it('returns null without an @', () => {
    expect(extractActiveMentionQuery('')).toBeNull();
    expect(extractActiveMentionQuery('hello there')).toBeNull();
  });

  it('reads the query after an @ at the start or after whitespace', () => {
    expect(extractActiveMentionQuery('@')).toEqual({ query: '', triggerIndex: 0 });
    expect(extractActiveMentionQuery('@an')).toEqual({ query: 'an', triggerIndex: 0 });
    expect(extractActiveMentionQuery('hi @an')).toEqual({ query: 'an', triggerIndex: 3 });
    expect(extractActiveMentionQuery('hi\n@an')).toEqual({ query: 'an', triggerIndex: 3 });
  });

  it('uses the last @ in the text', () => {
    expect(extractActiveMentionQuery('@bob hi @an')).toEqual({ query: 'an', triggerIndex: 8 });
  });

  it('ignores an @ inside a word', () => {
    expect(extractActiveMentionQuery('mail@an')).toBeNull();
  });

  it('closes the query once whitespace follows it', () => {
    expect(extractActiveMentionQuery('hi @ann ')).toBeNull();
    expect(extractActiveMentionQuery('hi @ann more')).toBeNull();
  });

  it('supports non-latin queries', () => {
    expect(extractActiveMentionQuery('привет @юля')).toEqual({ query: 'юля', triggerIndex: 7 });
  });
});

describe('insertMentionIntoText', () => {
  it('replaces the active query with the handle and a trailing space', () => {
    expect(insertMentionIntoText('hi @an', 3, 'ann')).toBe('hi @ann ');
    expect(insertMentionIntoText('@a', 0, 'ann')).toBe('@ann ');
  });
});

describe('pruneStaleMentions', () => {
  it('keeps only refs whose handle is still in the text', () => {
    expect(pruneStaleMentions('hi @ann', [ann, bob])).toEqual([ann]);
    expect(pruneStaleMentions('no tags left', [ann, bob])).toEqual([]);
    expect(pruneStaleMentions('anything', [])).toEqual([]);
  });

  it('matches case-insensitively and before punctuation', () => {
    expect(pruneStaleMentions('thanks @ANN!', [ann])).toEqual([ann]);
    expect(pruneStaleMentions('@ann, @bob.', [ann, bob])).toEqual([ann, bob]);
  });

  it('drops refs whose handle only appears inside another word', () => {
    expect(pruneStaleMentions('hi @annie', [ann])).toEqual([]);
    expect(pruneStaleMentions('mail@ann', [ann])).toEqual([]);
  });

  it('treats handle characters literally', () => {
    const dotted = { userId: 'u-dot', handle: 'a.b' };
    expect(pruneStaleMentions('hi @a.b', [dotted])).toEqual([dotted]);
    expect(pruneStaleMentions('hi @axb', [dotted])).toEqual([]);
  });
});

describe('uniqueTaggedUserIds', () => {
  it('lists each user once in first-seen order', () => {
    expect(uniqueTaggedUserIds([bob, ann, { userId: 'u-bob', handle: 'Bob' }])).toEqual([
      'u-bob',
      'u-ann',
    ]);
    expect(uniqueTaggedUserIds([])).toEqual([]);
  });
});

describe('splitBodyByMentions', () => {
  it('returns the body as one text segment without mentions', () => {
    expect(splitBodyByMentions('just text', [ann])).toEqual([{ kind: 'text', text: 'just text' }]);
    expect(splitBodyByMentions('mail a@b.com', [])).toEqual([
      { kind: 'text', text: 'mail a@b.com' },
    ]);
  });

  it('splits mentions at the start and end', () => {
    expect(splitBodyByMentions('@ann hi @bob', [ann, bob])).toEqual([
      { kind: 'mention', text: '@ann', ref: ann },
      { kind: 'text', text: ' hi ' },
      { kind: 'mention', text: '@bob', ref: bob },
    ]);
  });

  it('splits adjacent mentions and repeated handles', () => {
    expect(splitBodyByMentions('@ann @bob @ann', [ann, bob])).toEqual([
      { kind: 'mention', text: '@ann', ref: ann },
      { kind: 'text', text: ' ' },
      { kind: 'mention', text: '@bob', ref: bob },
      { kind: 'text', text: ' ' },
      { kind: 'mention', text: '@ann', ref: ann },
    ]);
  });

  it('keeps the original casing and trailing punctuation as text', () => {
    expect(splitBodyByMentions('thanks @ANN!', [ann])).toEqual([
      { kind: 'text', text: 'thanks ' },
      { kind: 'mention', text: '@ANN', ref: ann },
      { kind: 'text', text: '!' },
    ]);
  });

  it('prefers the longest matching handle', () => {
    const dotted = { userId: 'u-dot', handle: 'ann.b' };
    expect(splitBodyByMentions('hi @ann.b and @ann.', [ann, dotted])).toEqual([
      { kind: 'text', text: 'hi ' },
      { kind: 'mention', text: '@ann.b', ref: dotted },
      { kind: 'text', text: ' and ' },
      { kind: 'mention', text: '@ann', ref: ann },
      { kind: 'text', text: '.' },
    ]);
  });

  it('renders unresolved handles as mentions without a ref', () => {
    expect(splitBodyByMentions('hi @zed and @ann', [ann, bob])).toEqual([
      { kind: 'text', text: 'hi ' },
      { kind: 'mention', text: '@zed', ref: null },
      { kind: 'text', text: ' and ' },
      { kind: 'mention', text: '@ann', ref: ann },
    ]);
  });

  it('handles non-latin text and emoji around mentions', () => {
    const yulia = { userId: 'u-yulia', handle: 'юля' };
    expect(splitBodyByMentions('привет @юля 😀 @ann', [yulia, ann])).toEqual([
      { kind: 'text', text: 'привет ' },
      { kind: 'mention', text: '@юля', ref: yulia },
      { kind: 'text', text: ' 😀 ' },
      { kind: 'mention', text: '@ann', ref: ann },
    ]);
    expect(splitBodyByMentions('привет @юля', [])).toEqual([{ kind: 'text', text: 'привет @юля' }]);
  });

  it('does not split handles glued to other text', () => {
    expect(splitBodyByMentions('@ann@bob x@ann', [ann, bob])).toEqual([
      { kind: 'text', text: '@ann@bob x@ann' },
    ]);
  });
});
