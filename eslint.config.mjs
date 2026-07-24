import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { ignores: ['**/dist/**', '**/.next/**', '**/node_modules/**'] },
  { rules: { 'no-console': 'error', 'no-restricted-syntax': ['error', { selector: 'TSEnumDeclaration', message: 'Use literal unions instead of TypeScript enums.' }] } },
];
