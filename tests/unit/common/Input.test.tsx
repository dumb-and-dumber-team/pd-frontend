import { fireEvent, render, screen } from '@testing-library/react'
import Input from '@/features/common/components/Input'

test('레이블로 입력을 찾고 변경 이벤트를 전달한다', () => {
  const change = jest.fn()
  render(<Input label="검색" value="" onChange={e => change(e.target.value)} />)
  fireEvent.change(screen.getByLabelText('검색'), { target: { value: '테스트' } })
  expect(change).toHaveBeenCalledWith('테스트')
})

test('안내와 오류를 연결하고 오류 해제 시 연결을 정리한다', () => {
  const { rerender } = render(<Input label="이름" hint="안내" error="필수 입력" readOnly />)
  const input = screen.getByRole('textbox', { name: '이름' })
  expect(input).toHaveAccessibleDescription('안내 필수 입력')
  expect(input).toBeInvalid()
  expect(input).toHaveAttribute('readonly')
  rerender(<Input label="이름" hint="안내" disabled />)
  expect(input).toHaveAccessibleDescription('안내')
  expect(input).toBeDisabled()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
