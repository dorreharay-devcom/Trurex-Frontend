import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const LUCIDE_ENTRY = 'node_modules/lucide-react-native/dist/esm/lucide-react-native.js';
const ICONS_MODULE = 'src/shared/ui/icons.ts';

function readProjectFile(file: string): string {
  return readFileSync(path.resolve(file), 'utf8');
}

const lucideFileByName = new Map(
  [
    ...readProjectFile(LUCIDE_ENTRY).matchAll(/export \{([^}]+)\} from '\.\/icons\/([\w-]+)\.js'/g),
  ].flatMap(([, names, file]) =>
    names.split(',').map(
      (spec) =>
        [
          spec
            .trim()
            .split(/\s+as\s+/)
            .pop(),
          file,
        ] as const,
    ),
  ),
);

const sharedIcons = [
  ...readProjectFile(ICONS_MODULE).matchAll(
    /export \{ default as (\w+) \} from 'lucide-react-native\/dist\/esm\/icons\/([\w-]+)';/g,
  ),
].map(([, name, file]) => ({ name, file }));

describe('shared icons', () => {
  it('exports every icon from the file lucide-react-native uses for that name', () => {
    const mismatched = sharedIcons.filter(({ name, file }) => lucideFileByName.get(name) !== file);

    expect(sharedIcons.length).toBeGreaterThan(0);
    expect(mismatched).toEqual([]);
  });
});
