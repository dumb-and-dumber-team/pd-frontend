import { expect, test } from '@playwright/test'

const base = `/player/${encodeURIComponent('테스트 유저')}/KR1`

test('키보드 이동, 방문 기록, 새로고침에서 플레이어와 현재 메뉴를 유지한다', async ({ page }) => {
  await page.goto(base)
  const current = page.getByRole('navigation').locator('a[aria-current="page"]')
  await expect(current).toHaveText('DASHBOARD')
  await current.focus()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'ANALYSIS' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(`${base}/analysis`)
  await expect(current).toHaveText('ANALYSIS')
  await page.getByRole('link', { name: 'MATCHES' }).click()
  await expect(page).toHaveURL(`${base}/matches`)
  await page.reload()
  await expect(current).toHaveText('MATCHES')
  await expect(page.getByRole('main')).toContainText('테스트 유저#KR1')
  await page.goBack()
  await expect(current).toHaveText('ANALYSIS')
  await page.goForward()
  await expect(current).toHaveText('MATCHES')
  await page.getByRole('link', { name: 'DASHBOARD' }).click()
  await expect(page).toHaveURL(base)
  await page.getByRole('link', { name: 'PLAYDNA 홈' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('navigation')).toHaveCount(0)
})

for (const width of [360, 768, 1440]) {
  test(`${width}px에서 긴 이름과 메뉴가 화면 안에 표시되고 하단에 Footer가 배치된다`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/player/VeryLongPlayerNameWithoutSpaces123456789/KR1')
    await expect(page.getByRole('navigation')).toBeVisible()
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await page.getByRole('contentinfo').evaluate(el => el.getBoundingClientRect().bottom)).toBeCloseTo(800, 0)
  })
}
