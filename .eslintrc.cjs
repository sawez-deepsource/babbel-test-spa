module.exports = {
  extends: [
    'next',
    'next/core-web-vitals',
    'plugin:compat/recommended',
    '@babbel/eslint-config/react-typescript',
    '@babbel/eslint-config/jest',
    // this isomorphic needs to be the last entry!
    '@babbel/eslint-config/isomorphic',
  ],
  plugins: ['compat'],
  rules: {
    'eslint-comments/require-description': 'off',
    'import/extensions': [
      'error',
      'always',
      { ignorePackages: true, pattern: { js: 'never', ts: 'never', tsx: 'never' } },
    ],
    'import/group-exports': 'off',
    'max-classes-per-file': 'off',
    'no-restricted-imports': [
      'error',
      {
        paths: [
          // ensure `styled` etc are always imported from `design-system.lib` and not `styled-components`
          // see https://github.com/lessonnine/design-system.lib/blob/main/package/README.md#re-exporting-styled-components-from-the-library
          // see `topLevelImportPaths` in `./.next.config.js`
          {
            name: 'styled-components',
            importNames: ['default', 'css', 'createGlobalStyle'],
            message: "Please import from '@lessonnine/design-system.lib' instead.",
          },
        ],
      },
    ],
    // disabled in favour of @typescript-eslint/no-unused-vars
    'no-unused-vars': 'off',
    'perfectionist/sort-array-includes': 'off',
    'perfectionist/sort-classes': 'off',
    'perfectionist/sort-imports': [
      'error',
      {
        environment: 'node',
        groups: [
          ['side-effect', 'side-effect-style'],
          ['builtin', 'external'],
          ['index', 'internal', 'parent', 'sibling', 'unknown'],
          'object',
          ['builtin-type', 'external-type'],
          ['index-type', 'internal-type', 'parent-type', 'sibling-type', 'type'],
          'style',
        ],
        // tell this rule that the following import paths are internal files to sort those into the correct group
        internalPattern: ['^src/.+', '^fixtures/.+'],
      },
    ],
    'perfectionist/sort-intersection-types': 'off',
    'perfectionist/sort-jsx-props': 'off',
    'perfectionist/sort-objects': 'off',
    'perfectionist/sort-object-types': 'off',
    'perfectionist/sort-switch-case': 'off',
    'perfectionist/sort-union-types': 'off',
    'react/destructuring-assignment': 'off',
    'react/function-component-definition': 'off',
    'react/jsx-props-no-spreading': 'off',
    'react/require-default-props': 'off',
    'react-perf/jsx-no-new-array-as-prop': 'off',
    'react-perf/jsx-no-new-function-as-prop': 'off',
    'react-perf/jsx-no-new-object-as-prop': 'off',
    '@typescript-eslint/consistent-type-definitions': 'off',
    // This rule would complain about e.g. `<button onClick={async () => { ... }}>`, which is valid and often the intended
    // behaviour. Disabling just the checksVoidReturn option allows such usage – and hopefully doesn't hide any "real" issues.
    // @see https://github.com/typescript-eslint/typescript-eslint/issues/4619
    '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: false }],
    '@typescript-eslint/naming-convention': [
      'error',
      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },
    ],
    // disabled in favour of no-throw-literal
    '@typescript-eslint/no-throw-literal': 'off',
    // Disabled because it's not clear what would be expected for fixing most issues. (Type-casting would work, but this seems
    // to miss the point). The other no-unsafe-* rules are enabled and should catch most problems.
    '@typescript-eslint/no-unsafe-assignment': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    // disabled in favour of global-require – both rules seem to catch the same issues
    '@typescript-eslint/no-var-requires': 'off',
    // disabled in favour of require-await
    '@typescript-eslint/require-await': 'off',
    'unicorn/filename-case': 'off',
    // Disabling because the app uses `null` a lot, e.g.:
    // - in API responses
    // - JSX components returning `null` if some condition is met. The alternatives of returning `undefined`, nothing,
    //   or empty fragments fail other rules even though all these should be valid options.
    'unicorn/no-null': 'off',
    'unicorn/numeric-separators-style': 'off',
    'unicorn/prefer-module': 'off',
    'unicorn/prefer-native-coercion-functions': 'off',
    'unicorn/prevent-abbreviations': 'off',
  },
  overrides: [
    {
      files: ['__tests__/**/*.test.{js,ts,tsx}', '__tests__/testHelper/**/*.{js,ts,tsx}'],
      rules: {
        // Disabling to allow tests like `expect(element.textContent).toBe('some text')`. This construct passes only if
        // the ENTIRE test content matches exactly. `toHaveTextContext` in contrast passes even for partial matches, which
        // can hide issues. That matcher allows passing Regexps and the recommendation is to use those when full matches are
        // needed – however, that would require escaping other characters like `.` as well which seems silly.
        'jest-dom/prefer-to-have-text-content': 'off',
        'no-console': 'off',
        'n/no-unsupported-features/node-builtins': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/no-unsafe-return': 'off',
        // sometimes causes issues for mocked functions
        '@typescript-eslint/unbound-method': 'off',
        'unicorn/consistent-function-scoping': ['error', { checkArrowFunctions: false }],
      },
    },
    {
      files: ['src/**/*.{js,ts,tsx}'],
      rules: {
        // Data from the backend.lambda is usually camelcase. Thus, disabling this rule to avoid extensive renaming.
        camelcase: 'off',
        // Disabled because: many files have export statements throughout them to keep e.g. other useful groupings intact
        'import/exports-last': 'off',
        'import/no-default-export': 'off',
        // This file group is in browser env, so no need to check for node support. 'plugin:compat/recommended' is
        // taking care of checking for supported features.
        'n/no-unsupported-features/node-builtins': 'off',
        'react/prop-types': 'off',
        // allow using `window`
        'unicorn/prefer-global-this': 'off',
      },
    },
    {
      // scripts at root, e.g. various config scripts
      files: ['./*.js', './*.ts'],
      rules: {
        'import/no-default-export': 'off',
        'import/no-extraneous-dependencies': [
          'error',
          {
            devDependencies: true,
          },
        ],
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/no-unsafe-return': 'off',
        '@typescript-eslint/triple-slash-reference': 'off',
        'unicorn/no-anonymous-default-export': 'off',
      },
    },
    {
      files: ['scripts/**/*.{js,mjs,ts}'],
      rules: {
        'no-console': 'off',
        'import/no-extraneous-dependencies': [
          'error',
          {
            devDependencies: true,
          },
        ],
        '@typescript-eslint/no-unsafe-argument': 'off',
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/no-unsafe-return': 'off',
      },
    },
  ],
  root: true,
  settings: {
    node: {
      version: '>=20.0.0',
    },
    'import/resolver': {
      node: {
        paths: ['.'],
      },
    },
  },
};
