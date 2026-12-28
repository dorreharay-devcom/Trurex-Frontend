import { FunctionsHttpError } from '@supabase/supabase-js';
import { describe, expect, it } from 'vitest';
import { diditSessionErrorKind } from '~/features/identity-verification/lib/diditSessionError';

const httpError = (status: number) => new FunctionsHttpError(new Response(null, { status }));

describe('diditSessionErrorKind', () => {
  it('maps the documented edge function statuses', () => {
    expect(diditSessionErrorKind(httpError(409))).toBe('alreadyVerified');
    expect(diditSessionErrorKind(httpError(502))).toBe('unavailable');
  });

  it('treats other statuses and non-http errors as unknown', () => {
    expect(diditSessionErrorKind(httpError(500))).toBe('unknown');
    expect(diditSessionErrorKind(httpError(401))).toBe('unknown');
    expect(diditSessionErrorKind({ status: 409 })).toBe('unknown');
    expect(diditSessionErrorKind(new Error('boom'))).toBe('unknown');
    expect(diditSessionErrorKind(null)).toBe('unknown');
  });
});
