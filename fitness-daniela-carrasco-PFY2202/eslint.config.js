import js from '@eslint/js';
import react from 'eslint-plugin-react';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'coverage/', 'node_modules/'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx,cjs}'],
    ...react.configs.flat.recommended,
  },
  react.configs.flat['jsx-runtime'],
  {
    files: ['**/*.{js,jsx,cjs}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': hooks },
    settings: { react: { version: '18.3' } },
    rules: {
      ...hooks.configs.recommended.rules,
      'react/prop-types': 'off',
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
  { files: ['**/*.cjs'], languageOptions: { sourceType: 'commonjs' } },
  { files: ['tests/**'], languageOptions: { globals: globals.jest } },
  {
    files: ['cypress/**'],
    languageOptions: { globals: { ...globals.mocha, cy: 'readonly', Cypress: 'readonly' } },
  },
];
