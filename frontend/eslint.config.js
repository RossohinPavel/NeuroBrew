//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'
import typescriptEslint from '@typescript-eslint/eslint-plugin'
import { defineConfig } from 'eslint/config'
import unusedImports from 'eslint-plugin-unused-imports'

export default defineConfig([
  ...tanstackConfig,
  {
    name: 'neurobrew/frontend/typescript-recommended',
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      ...typescriptEslint.configs['eslint-recommended'].overrides?.[0]?.rules,
      ...typescriptEslint.configs['recommended-type-checked'].rules,
    },
  },
  {
    rules: {
      'import/no-cycle': 'off',
      'import/order': 'off',
      'sort-imports': 'off',
      'node/prefer-node-protocol': 'off',
      '@typescript-eslint/array-type': 'off',
      'pnpm/json-enforce-catalog': 'off',
    },
  },
  {
    name: 'neurobrew/frontend',
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      'unused-imports': unusedImports,
    },
    rules: {
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-expect-error': 'allow-with-description', 'ts-ignore': true },
      ],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          args: 'after-used',
          argsIgnorePattern: '^_',
          vars: 'all',
          varsIgnorePattern: '^_',
        },
      ],
      'import/export': 'error',
      'import/order': [
        'error',
        {
          alphabetize: { caseInsensitive: true, order: 'asc' },
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object', 'type'],
          'newlines-between': 'never',
          pathGroups: [
            { group: 'internal', pattern: '{@,#}/**', position: 'before' },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
        },
      ],
      'import/newline-after-import': ['error', { considerComments: true, count: 2, exactCount: true }],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/indent': ['error', 2],
      '@stylistic/keyword-spacing': ['error', { after: true, before: true }],
      '@stylistic/max-len': ['error', { code: 100 }],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/quotes': ['error', 'double'],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/space-before-blocks': ['error', 'always'],
      '@stylistic/space-in-parens': ['error', 'never'],
      curly: ['error', 'multi-line'],
      'no-console': 'error',
      'no-empty': 'error',
      'no-irregular-whitespace': ['error', { skipStrings: false, skipTemplates: false }],
      'no-prototype-builtins': 'error',
      'no-unexpected-multiline': 'error',
    },
  },
  {
    ignores: ['eslint.config.js', 'src/routeTree.gen.ts', 'src/common/shadcn/**'],
  },
])
