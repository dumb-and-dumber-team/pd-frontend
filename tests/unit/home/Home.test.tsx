import { render, screen, within } from '@testing-library/react'
import Home from '@/app/page'

test('HOME에서 분석 대상과 서비스 소개를 확인할 수 있다', () => {
  render(<Home />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('당신의 플레이에는 DNA가 있다')
  expect(screen.getByText('KR 서버 · 솔로 랭크 · 최대 20경기')).toBeInTheDocument()
  const intro = screen.getByRole('region', { name: '당신의 플레이 성향은?' })
  expect(intro).toHaveTextContent('협곡 칭호')
  expect(intro).toHaveTextContent('강점과 보완점')
  const areas = within(intro).getByRole('list', { name: '분석 영역' })
  expect(within(areas).getAllByRole('listitem').map(item => item.textContent)).toEqual([
    '전투', '성장', '생존', '시야', '팀 기여',
  ])
})
