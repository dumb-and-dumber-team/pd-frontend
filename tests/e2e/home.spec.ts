import { test, expect } from '@playwright/test'

test('초기 페이지가 한국어 문서로 열린다', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('당신의 플레이에는 DNA가 있다')
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('contentinfo')).toBeVisible()
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(page.getByRole('list', { name: '분석 영역' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})

test('Header 로고와 브라우저 아이콘을 불러온다', async ({ page }) => {
  await page.goto('/')
  const logo = page.getByRole('img', { name: 'PLAYDNA' })
  await logo.evaluate((img: HTMLImageElement) => img.decode())
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(logo).toHaveCSS('width', width === 360 ? '128px' : '160px')
    await expect(page.getByRole('banner')).toHaveCSS('height', '65px')
  }
  const icon = page.locator('link[rel="icon"][type="image/png"]')
  await expect(icon).toHaveAttribute('sizes', '64x64')
  await icon.evaluate(async (link: HTMLLinkElement) => {
    const image = new Image()
    image.src = link.href
    await image.decode()
  })
  await page.goto('/player/Player/KR1')
  const home = page.getByRole('link', { name: 'PLAYDNA 홈' })
  await home.focus()
  await expect(home).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/')
})
