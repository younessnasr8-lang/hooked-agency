import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testIgnore: ['unit/**'],
  timeout: 120_000,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    // Chrome système si présent (CI/staging), sinon navigateur Playwright.
    channel: process.env.PW_CHANNEL || undefined,
  },
  reporter: [['list']],
})
