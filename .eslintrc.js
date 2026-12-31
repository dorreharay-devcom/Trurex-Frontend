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
