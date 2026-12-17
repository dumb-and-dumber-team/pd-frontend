import { test, expect } from '@playwright/test'

test('초기 페이지가 한국어 문서로 열린다', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PLAYDNA')
})
