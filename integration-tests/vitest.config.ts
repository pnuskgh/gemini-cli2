/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 180000, // 180 seconds
    globalSetup: './globalSetup.ts',
    reporters: ['default'],
    include: ['**/*.test.js'],
    retry: 2,
    maxConcurrency: 1,
  },
});
