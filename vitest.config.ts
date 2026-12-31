import { defineConfig } from 'vitest/config';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

const TEST_FILE_SUFFIX = /\.test\.ts$/;

function testedSource(testFile: string): string | undefined {
  const base = testFile.replace(TEST_FILE_SUFFIX, '');
  return [`${base}.ts`, `${base.replace(/\.[\w-]+$/, '')}.ts`].find((source) =>
    existsSync(path.resolve(__dirname, source)),
  );
}

const testedSources = [
  ...new Set(
    readdirSync(path.resolve(__dirname, 'src'), { recursive: true, encoding: 'utf8' })
      .filter((file) => TEST_FILE_SUFFIX.test(file))
      .map((file) => testedSource(`src/${file}`))
      .filter((source) => source !== undefined),
  ),
];

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'text-summary'],
      include: testedSources,
      thresholds: {
        lines: 95,
        functions: 95,
        branches: 90,
        statements: 95,
      },
    },
  },
  resolve: {
    alias: {
      '~': path.resolve(__dirname, 'src'),
    },
  },
  define: {
    __DEV__: false,
  },
});
