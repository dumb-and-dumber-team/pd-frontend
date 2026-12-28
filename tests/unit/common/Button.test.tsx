import { fireEvent, render, screen } from '@testing-library/react'
import Button from '@/features/common/components/Button'

test('기본 버튼은 폼을 제출하지 않고 클릭을 전달한다', () => {
  const onClick = jest.fn()
  render(<Button onClick={onClick}><span>검색</span></Button>)
  const button = screen.getByRole('button', { name: '검색' })
  expect(button).toHaveAttribute('type', 'button')
  fireEvent.click(button)
  expect(onClick).toHaveBeenCalledTimes(1)
})

test('비활성 또는 로딩 중에는 클릭을 차단하고 이름을 유지한다', () => {
  const onClick = jest.fn()
  const { rerender } = render(<Button disabled onClick={onClick}>분석</Button>)
  const button = screen.getByRole('button')
  fireEvent.click(button)
  rerender(<Button type="submit" isLoading onClick={onClick}>분석</Button>)
  expect(button).toHaveAttribute('type', 'submit')
  expect(button).toHaveAccessibleName('분석')
  expect(button).toHaveAttribute('aria-busy', 'true')
  expect(button).toBeDisabled()
  fireEvent.click(button)
  expect(onClick).not.toHaveBeenCalled()
})
