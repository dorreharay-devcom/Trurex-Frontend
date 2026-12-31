const LAYERS_ABOVE = {
  shared: ['features', 'widgets', 'pages', 'app'],
  features: ['widgets', 'pages', 'app'],
  widgets: ['pages', 'app'],
  pages: ['app'],
};

const upwardImports = (layer) => ({
  group: LAYERS_ABOVE[layer].map((above) => `~/${above}/**`),
  message: `src/${layer} may only import from the layers below it: app → pages → widgets → features → shared.`,
});

const restrictImports = (...patterns) => ['error', { patterns }];

const ICONS_MESSAGE =
  'Import icons from ~/shared/ui/icons: the lucide-react-native entry bundles every icon it ships.';

module.exports = {
  extends: ['expo', 'prettier'],
  plugins: ['prettier'],
  ignorePatterns: [
    'node_modules/',
    '.expo/',
    'dist/',
    'web-build/',
    'ios/',
    'android/',
    'coverage/',
    '.netlify/',
    '*.tsbuildinfo',
  ],
  rules: {
    'prettier/prettier': 'error',
    '@typescript-eslint/no-explicit-any': 'error',
    'no-restricted-syntax': [
      'error',
      {
        selector:
          "CallExpression[callee.name=/^(cssInterop|remapProps)$/][arguments.0.object.name='Animated']",
        message:
          'Register NativeWind interop on a dedicated Animated.createAnimatedComponent(View), never on a shared Animated component: the interop is global and strips the static styles from every Reanimated view that mixes them with an animated style.',
      },
    ],
  },
  overrides: [
    {
      files: ['src/**'],
      excludedFiles: ['src/shared/ui/icons.ts'],
      rules: {
        '@typescript-eslint/no-restricted-imports': [
          'error',
          {
            paths: [
              { name: 'lucide-react-native', allowTypeImports: true, message: ICONS_MESSAGE },
            ],
            patterns: [{ group: ['lucide-react-native/*'], message: ICONS_MESSAGE }],
          },
        ],
      },
    },
    ...Object.keys(LAYERS_ABOVE).map((layer) => ({
      files: [`src/${layer}/**`],
      rules: { 'no-restricted-imports': restrictImports(upwardImports(layer)) },
    })),
    {
      files: ['src/features/rex-create/**'],
      rules: {
        'no-restricted-imports': restrictImports(upwardImports('features'), {
          group: ['~/features/rex-detail/**'],
          message:
            'rex-detail imports rex-create, so rex-create must not import rex-detail: move what both need into src/shared.',
        }),
      },
    },
  ],
};
