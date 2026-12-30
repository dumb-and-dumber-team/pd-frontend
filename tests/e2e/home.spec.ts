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
    const input = page.getByRole('textbox', { name: 'Riot ID' })
    const button = page.getByRole('button', { name: '분석하기' })
    await expect(input).toBeVisible()
    await expect(button).toBeDisabled()
    await input.fill('긴 플레이어 이름'.repeat(10))
    await input.blur()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await input.clear()
  }
})

test('HOME에서 입력 오류를 수정한 뒤 클릭과 Enter로 한 번씩 제출한다', async ({ page }) => {
  await page.goto('/')
  const input = page.getByRole('textbox', { name: 'Riot ID' })
  const button = page.getByRole('button', { name: '분석하기' })
  const form = page.getByRole('form', { name: 'Riot ID 검색' })
  const status = form.getByRole('status')
  await form.evaluate(element => {
    let count = 0
    element.addEventListener('submit', () => element.setAttribute('data-submits', String(++count)))
  })
  await input.fill('테스트 유저')
  await input.press('Enter')
  await expect(form.getByRole('alert')).toHaveText('이름과 태그를 #으로 구분해 주세요.')
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate(() => navigator.clipboard.writeText(' 테스트 유저 # kR1 '))
  await input.selectText()
  await input.press('ControlOrMeta+v')
  await expect(input).toHaveValue(' 테스트 유저 # kR1 ')
  await expect(form.getByRole('alert')).toHaveCount(0)
  await input.press('Tab')
  await expect(button).toBeFocused()
  await button.click()
  await expect(form).toHaveAttribute('data-submits', '1')
  await expect(status).toContainText('형식을 확인했어요')
  await input.fill('Player#Test#KR1')
  await expect(status).toBeEmpty()
  await input.press('Enter')
  await expect(status).toContainText('형식을 확인했어요')
  await expect(page).toHaveURL('/')
  await expect(form).toHaveAttribute('data-submits', '2')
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
