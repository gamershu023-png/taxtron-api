import { defineConfig } from 'vitest/config';

// Needs Playwright with Chromium on the machine, and a fresh `npm run build`.
export default defineConfig({ test: { include: ['e2e/**/*.e2e.ts'], testTimeout: 30_000, hookTimeout: 30_000 } });
