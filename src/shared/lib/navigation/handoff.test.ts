import { describe, expect, it } from 'vitest';
import { createHandoff } from './handoff';

describe('createHandoff', () => {
  it('holds nothing until a value is set', () => {
    expect(createHandoff<string>().peek()).toBeNull();
  });

  it('keeps the value for every reader until it is cleared', () => {
    const handoff = createHandoff<string>();
    handoff.set('draft');
    expect(handoff.peek()).toBe('draft');
    expect(handoff.peek()).toBe('draft');
    handoff.clear();
    expect(handoff.peek()).toBeNull();
  });

  it('replaces an earlier value', () => {
    const handoff = createHandoff<string>();
    handoff.set('first');
    handoff.set('second');
    expect(handoff.peek()).toBe('second');
  });

  it('keeps separate handoffs apart', () => {
    const left = createHandoff<string>();
    const right = createHandoff<string>();
    left.set('left');
    expect(right.peek()).toBeNull();
    right.clear();
    expect(left.peek()).toBe('left');
  });
});
