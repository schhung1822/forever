import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['.next', 'dist', 'node_modules', '_archive-nextgency']),
  {
    files: ['**/*.{js,jsx,mjs}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: { ...globals.browser, process: 'readonly' },
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    // Component chép từ React Bits (reactbits.dev): `motion` chỉ được dùng trong JSX (<motion.div>)
    // nên luật no-unused-vars báo nhầm - dự án không cài eslint-plugin-react để nhận biết điều đó.
    files: ['src/components/reactbits/**/*.jsx'],
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^([A-Z_]|motion$)' }],
    },
  },
  {
    // Chạy trên server / Node (Server Components đọc file, Route Handlers, API admin,
    // script kiểm tra bản dịch, cấu hình) - cần globals của Node chứ không chỉ của trình duyệt.
    files: [
      'src/scripts/**/*.js',
      'scripts/**/*.{js,mjs}',
      'src/lib/**/*.{js,jsx}',
      'src/app/**/*.{js,jsx}',
      'server/**/*.js',
      '*.config.{js,mjs}',
    ],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
  },
])
