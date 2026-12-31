import { useEffect, useState } from 'react';
import type { Handoff } from '~/shared/lib/navigation/handoff';

export function useHandoff<T>(handoff: Handoff<T>): T | null {
  const [value] = useState(handoff.peek);
  useEffect(() => handoff.clear(), [handoff]);
  return value;
}
