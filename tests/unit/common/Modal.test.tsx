import { fireEvent, render, screen } from '@testing-library/react'
import Modal from '@/features/common/components/Modal'

// jsdom에는 네이티브 모달 동작이 없어 열림 상태만 대체한다.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false }
})

test('제목과 설명을 연결하고 부모의 열림 상태를 따른다', () => {
  const onClose = jest.fn()
  const view = (isOpen: boolean) => (
    <Modal isOpen={isOpen} title="상세" description="도움말" onClose={onClose}>내용</Modal>
  )
  const { rerender } = render(view(false))
  expect(screen.queryByRole('dialog')).toBeNull()
  rerender(view(true))
  const dialog = screen.getByRole('dialog', { name: '상세' })
  expect(dialog).toHaveAccessibleDescription('도움말')
  fireEvent.click(screen.getByText('내용'))
  expect(onClose).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: '닫기' }))
  expect(onClose).toHaveBeenCalledTimes(1)
  rerender(view(false))
  expect(dialog).not.toBeVisible()
})

test('배경 클릭 설정과 ESC에 해당하는 cancel 이벤트를 처리한다', () => {
  const onClose = jest.fn()
  const props = { isOpen: true, onClose, title: '상세', children: '내용' }
  const { rerender } = render(<Modal {...props} closeOnBackdropClick={false} />)
  const dialog = screen.getByRole('dialog')
  fireEvent.click(dialog)
  expect(onClose).not.toHaveBeenCalled()
  fireEvent(dialog, new Event('cancel', { cancelable: true }))
  expect(onClose).toHaveBeenCalledTimes(1)
  rerender(<Modal {...props} />)
  fireEvent.click(dialog)
  expect(onClose).toHaveBeenCalledTimes(2)
})
