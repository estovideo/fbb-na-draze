const globals = require('globals');
module.exports = [
  { ignores: ['node_modules/**', 'playwright-report/**', 'test-results/**'] },
  { files: ['v*/hra-*.js'], languageOptions: { ecmaVersion: 'latest', sourceType: 'script', globals: { ...globals.browser, THREE: 'readonly' } },
    rules: { 'no-dupe-keys': 'error', 'no-duplicate-case': 'error', 'no-unreachable': 'warn' } }
];