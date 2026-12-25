/*
 * SPDX-FileCopyrightText: 2026 Frepple bv
 * SPDX-License-Identifier: MIT
 */

import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import prettier from 'eslint-config-prettier';

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}'],
  },

  globalIgnores([
    '**/dist/**',
    '**/dist-ssr/**',
    '**/coverage/**',
    '**/node_modules/**',
    '**/venv/**',
    '**/.venv/**',
    '**/build/**',
    '**/__pycache__/**',
    '**/static/**',
    'freppledb/common/common/**',
    '**/vendor-*/**',
    '**/*.min.js',
  ]),

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.jquery,
        ...globals.node,
        moment: 'readonly',
      },
    },
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  prettier,

  {
    name: 'app/blank-line-before-function',
    rules: {
      // Inlined modules land directly after imports; keep a blank line
      // before function declarations. Placed after the prettier entry so
      // it stays enabled. First statement in a block is exempt by design.
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'function' },
      ],
    },
  },
]);
