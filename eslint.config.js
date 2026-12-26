import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: ['node_modules/**', 'assets/**'],
  },
  js.configs.recommended,
  {
    files: ['js/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // Les blocs catch volontairement vides (localStorage indisponible, etc.) sont acceptés
      'no-empty': ['error', { allowEmptyCatch: true }],
      // Les paramètres inutilisés des callbacks (ex. (_, i)) ne sont pas signalés
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }],
    },
  },
];
