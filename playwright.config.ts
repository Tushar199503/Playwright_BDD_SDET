import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30000,
  retries : 1,
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['json', { outputFile: 'reports/json-report/report.json' }],
  ],
});
