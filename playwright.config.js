import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'https://transaction-page-zeta.vercel.app',
    headless: true
  }
});