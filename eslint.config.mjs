import js from '@eslint/js';
import globals from 'globals';
export default [
  { ignores: ['dist/**','.tmp/**','.cache/**','node_modules/**'] },
  js.configs.recommended,
  { files:['**/*.js'],languageOptions:{sourceType:'commonjs',globals:globals.node} },
  { files:['public/**/*.js'],languageOptions:{sourceType:'module',globals:globals.browser} }
];
