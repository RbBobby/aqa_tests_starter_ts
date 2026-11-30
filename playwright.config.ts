import { defineConfig } from '@playwright/test';
import { BASE_URL, TIMEOUT } from './services/constants';

export default defineConfig({
  testDir: './tests/api',
  globalSetup: './tests/global-setup',
  timeout: 60_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true }],
  ],
  use: {
    baseURL: BASE_URL,
    actionTimeout: TIMEOUT,
    trace: 'retain-on-failure',
  },
});
