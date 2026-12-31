export type Handoff<T> = {
  set: (value: T) => void;
  peek: () => T | null;
  clear: () => void;
};

export function createHandoff<T>(): Handoff<T> {
  let pending: T | null = null;
  return {
    set: (value) => {
      pending = value;
    },
    peek: () => pending,
    clear: () => {
      pending = null;
    },
  };
}
