import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3177'

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, browserName: 'chromium', channel: process.env.PW_CHANNEL },
  webServer: {
    command: 'npm run dev -- --hostname 127.0.0.1 --port 3177',
    url: baseURL,
    timeout: 120_000,
  },
})
