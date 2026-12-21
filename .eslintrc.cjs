module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', 'node_modules', 'public', 'supabase', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  overrides: [{ files: ['*.config.js', '*.config.cjs'], env: { node: true } }],
  rules: {
    // This project does not use PropTypes.
    'react/prop-types': 'off',
    // React Three Fiber uses its own props (position, intensity, ...).
    'react/no-unknown-property': 'off',
    'react/no-unescaped-entities': 'off',
    'no-unused-vars': ['warn', { varsIgnorePattern: '^React$', argsIgnorePattern: '^_' }],
  },
}
