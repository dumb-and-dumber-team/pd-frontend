import { fireEvent, render, screen } from '@testing-library/react'
import RiotIdSearchForm from '@/features/search/components/RiotIdSearchForm'

function setup() {
  render(<RiotIdSearchForm />)
  const input = screen.getByRole('textbox', { name: 'Riot ID' })
  return {
    input,
    form: screen.getByRole('form', { name: 'Riot ID 검색' }),
    button: screen.getByRole('button', { name: '분석하기' }),
    change: (value: string) => fireEvent.change(input, { target: { value } }),
  }
}

test('빈 값과 첫 입력 중에는 오류를 숨기고 포커스 이탈 후 오류를 연결한다', () => {
  const { input, button, change } = setup()
  expect(button).toBeDisabled()
  expect(input).toHaveAccessibleDescription('예: Player#KR1')
  change('  ')
  fireEvent.blur(input)
  change('Player')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  fireEvent.blur(input)
  expect(button).toBeDisabled()
  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription('예: Player#KR1 이름과 태그를 #으로 구분해 주세요.')
  change('Player#KR1')
  expect(button).toBeEnabled()
  expect(input).toBeValid()
  change('')
  expect(button).toBeDisabled()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('버튼을 거치지 않은 제출도 검증하고 기본 동작을 막는다', () => {
  const { form, input, change } = setup()
  change('#KR1')
  expect(fireEvent.submit(form)).toBe(false)
  expect(input).toHaveValue('#KR1')
  expect(screen.getByRole('alert')).toBeInTheDocument()
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

test('한글 조합 중 제출을 차단하고 조합 종료 후 제출할 수 있다', () => {
  const { form, input, change, button } = setup()
  change('테스트#KR1')
  fireEvent.compositionStart(input)
  expect(fireEvent.keyDown(input, { key: 'Enter', isComposing: true })).toBe(false)
  fireEvent.submit(form)
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
  fireEvent.compositionEnd(input)
  fireEvent.click(button)
  expect(screen.getByRole('status')).toHaveTextContent('형식을 확인했어요')
  change('다른 유저#KR1')
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})
