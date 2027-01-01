import { expect, test } from '@playwright/test'

const base = `/player/${encodeURIComponent('테스트 유저')}/KR1`

test('키보드 이동, 방문 기록, 새로고침에서 플레이어와 현재 메뉴를 유지한다', async ({ page }) => {
  await page.goto(base)
  const current = page.getByRole('navigation').locator('a[aria-current="page"]')
  await expect(page).toHaveURL(`${base}/analysis`)
  await expect(current).toHaveText('ANALYSIS')
  await current.focus()
  await page.keyboard.press('Tab')
  const navigation = page.getByRole('navigation', { name: '플레이어 결과' })
  await expect(navigation.getByRole('link', { name: 'DNA', exact: true })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(`${base}/dna`)
  await expect(current).toHaveText('DNA')
  await page.getByRole('link', { name: 'MATCHES' }).click()
  await expect(page).toHaveURL(`${base}/matches`)
  await page.reload()
  await expect(current).toHaveText('MATCHES')
  await expect(page.getByRole('main')).toContainText('테스트 유저#KR1')
  await page.goBack()
  await expect(current).toHaveText('DNA')
  await page.goForward()
  await expect(current).toHaveText('MATCHES')
  await page.getByRole('link', { name: 'ANALYSIS' }).click()
  await expect(page).toHaveURL(`${base}/analysis`)
  await expect(current).toHaveText('ANALYSIS')
  await page.getByRole('link', { name: 'PLAYDNA 홈' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('navigation')).toHaveCount(0)
})

for (const [segment, title] of [
  ['analysis', '플레이 스타일 분석'],
  ['dna', '나의 플레이 성향'],
  ['matches', '분석 경기 목록'],
]) {
  test(`${segment} 직접 진입 시 대상과 활성 메뉴를 복원한다`, async ({ page }) => {
    await page.goto(`${base}/${segment}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    await expect(page.getByRole('main')).toContainText('테스트 유저#KR1')
    await expect(page.locator('nav a[aria-current="page"]')).toHaveText(segment.toUpperCase())
    await expect(page.getByRole('navigation').getByRole('link')).toHaveCount(3)
  })
}

test('기본 주소에서 공백뿐인 태그는 HOME으로 돌려보낸다', async ({ page }) => {
  await page.goto('/player/Player/%20')
  await expect(page).toHaveURL('/')
})

for (const width of [360, 768, 1440]) {
  test(`${width}px에서 긴 이름과 메뉴가 화면 안에 표시되고 하단에 Footer가 배치된다`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/player/VeryLongPlayerNameWithoutSpaces123456789/KR1/analysis')
    await expect(page.getByRole('navigation')).toBeVisible()
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    const tabs = await page.getByRole('navigation').getByRole('link').evaluateAll(links =>
      links.map(link => {
        const { top, width } = link.getBoundingClientRect()
        return { top, width }
      }),
    )
    expect(tabs).toHaveLength(3)
    for (const tab of tabs) {
      expect(tab.top).toBe(tabs[0].top)
      expect(Math.abs(tab.width - tabs[0].width)).toBeLessThan(1)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await page.getByRole('contentinfo').evaluate(el => el.getBoundingClientRect().bottom)).toBeCloseTo(800, 0)
  })
}
