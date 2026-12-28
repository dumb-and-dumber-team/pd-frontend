import { render, screen } from '@testing-library/react'
import Card from '@/features/common/components/Card'

test('중첩 콘텐츠와 추가 속성을 유지한다', () => {
  render(
    <Card role="region" aria-label="요약" className="mt-4">
      <h2>분석 결과</h2>
      <p>전투</p>
      <footer>참고 지표</footer>
    </Card>,
  )
  const card = screen.getByRole('region', { name: '요약' })
  expect(card).toHaveClass('mt-4', 'bg-panel')
  expect(card).toHaveTextContent('분석 결과전투참고 지표')
})
