import { render, screen } from '@testing-library/react'
import { useSelectedLayoutSegment } from 'next/navigation'
import Header from '@/features/common/components/Header'
import Footer from '@/features/common/components/Footer'
import PlayerNavigation from '@/features/common/components/PlayerNavigation'

jest.mock('next/navigation', () => ({ useSelectedLayoutSegment: jest.fn() }))

test('공통 영역에 홈 링크, 고정 서버와 분석 안내를 표시한다', () => {
  render(<><Header /><Footer /></>)
  expect(screen.getByRole('link', { name: 'PLAYDNA 홈' })).toHaveAttribute('href', '/')
  expect(screen.getByRole('img', { name: 'PLAYDNA' })).toHaveAttribute(
    'src', '/images/brand/logo-horizontal.png',
  )
  expect(screen.getByRole('banner')).toHaveTextContent('KR')
  expect(screen.getByRole('contentinfo')).toHaveTextContent('공식 실력 평가는 아닙니다')
})

test.each([
  ['analysis', 'ANALYSIS'],
  ['dna', 'DNA'],
  ['matches', 'MATCHES'],
])('%s 경로에서 현재 메뉴만 표시하고 플레이어 경로를 유지한다', (segment, label) => {
  jest.mocked(useSelectedLayoutSegment).mockReturnValue(segment)
  render(<PlayerNavigation gameName="테스트 유저" tagLine="KR1" />)
  const base = `/player/${encodeURIComponent('테스트 유저')}/KR1`
  const links = screen.getAllByRole('link')
  expect(links.map(link => link.textContent)).toEqual(['ANALYSIS', 'DNA', 'MATCHES'])
  expect(links.map(link => link.getAttribute('href'))).toEqual([
    `${base}/analysis`, `${base}/dna`, `${base}/matches`,
  ])
  expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent(label)
})
