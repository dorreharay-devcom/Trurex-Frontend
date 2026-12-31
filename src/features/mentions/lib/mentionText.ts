import type { MentionRef } from '~/features/mentions/types/mention';

export type ActiveMentionQuery = { query: string; triggerIndex: number };

export type MentionTextSegment =
  | { kind: 'text'; text: string }
  | { kind: 'mention'; text: string; ref: MentionRef | null };

type MentionMatch = { start: number; end: number; ref: MentionRef | null };

const ACTIVE_MENTION_PATTERN = /(^|\s)@([^\s@]*)$/;

const ANY_HANDLE_PATTERN = /(^|\s)(@[a-zA-Z0-9_]{1,30})(?=$|[\s.,!?;:])/g;

export function extractActiveMentionQuery(text: string): ActiveMentionQuery | null {
  const match = ACTIVE_MENTION_PATTERN.exec(text);
  if (!match) return null;
  const [, leading, query] = match;
  return { query, triggerIndex: match.index + leading.length };
}

export function insertMentionIntoText(text: string, triggerIndex: number, handle: string): string {
  return `${text.slice(0, triggerIndex)}@${handle} `;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function mentionHandlePattern(handle: string): RegExp {
  return new RegExp(`(^|\\s)(@${escapeRegExp(handle)})(?=$|[\\s.,!?;:])`, 'gi');
}

export function pruneStaleMentions(text: string, refs: readonly MentionRef[]): MentionRef[] {
  return refs.filter((ref) => mentionHandlePattern(ref.handle).test(text));
}

export function uniqueTaggedUserIds(refs: readonly MentionRef[]): string[] {
  return Array.from(new Set(refs.map((ref) => ref.userId)));
}

function matchesOf(pattern: RegExp, body: string, ref: MentionRef | null): MentionMatch[] {
  return Array.from(body.matchAll(pattern), (match) => {
    const [, leading, handle] = match;
    const start = match.index + leading.length;
    return { start, end: start + handle.length, ref };
  });
}

function overlaps(a: MentionMatch, b: MentionMatch): boolean {
  return a.start < b.end && b.start < a.end;
}

function keepFirstNonOverlapping(candidates: readonly MentionMatch[]): MentionMatch[] {
  return candidates.reduce<MentionMatch[]>(
    (kept, candidate) =>
      kept.some((match) => overlaps(match, candidate)) ? kept : [...kept, candidate],
    [],
  );
}

function findMentionMatches(body: string, mentions: readonly MentionRef[]): MentionMatch[] {
  const longestHandleFirst = [...mentions].sort((a, b) => b.handle.length - a.handle.length);
  const knownMentions = longestHandleFirst.flatMap((ref) =>
    matchesOf(mentionHandlePattern(ref.handle), body, ref),
  );
  const unresolvedHandles = matchesOf(ANY_HANDLE_PATTERN, body, null);
  return keepFirstNonOverlapping([...knownMentions, ...unresolvedHandles]).sort(
    (a, b) => a.start - b.start,
  );
}

function textSegment(text: string): MentionTextSegment {
  return { kind: 'text', text };
}

function mentionSegment(body: string, { start, end, ref }: MentionMatch): MentionTextSegment {
  return { kind: 'mention', text: body.slice(start, end), ref };
}

export function splitBodyByMentions(
  body: string,
  mentions: readonly MentionRef[],
): MentionTextSegment[] {
  const matches = findMentionMatches(body, mentions);
  if (matches.length === 0) return [textSegment(body)];

  const textStarts = [0, ...matches.map((match) => match.end)];
  return [
    ...matches.flatMap((match, index) => [
      textSegment(body.slice(textStarts[index], match.start)),
      mentionSegment(body, match),
    ]),
    textSegment(body.slice(textStarts[matches.length])),
  ].filter((segment) => segment.text.length > 0);
}
