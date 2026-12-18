import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/**', 'coverage/**', '.forge/**'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.node },
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^React$' }],
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      eqeqeq: ['error', 'always'],
    },
  },
  { files: ['tests/**', '__mocks__/**'], languageOptions: { globals: { ...globals.node, ...globals.jest } } },
  { files: ['__mocks__/**', 'tests/helpers.js', 'tests/jiraFake.js', 'jest.config.js'], languageOptions: { sourceType: 'commonjs' } },
];
