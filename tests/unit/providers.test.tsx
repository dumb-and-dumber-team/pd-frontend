import { renderHook } from '@testing-library/react'
import { useQueryClient } from '@tanstack/react-query'
import Providers from '@/app/providers'

test('Provider가 다시 렌더링되어도 같은 클라이언트를 유지한다', () => {
  const { result, rerender } = renderHook(() => useQueryClient(), { wrapper: Providers })
  const client = result.current
  rerender()
  expect(result.current).toBe(client)
  expect(client.getDefaultOptions().queries).toMatchObject({
    retry: false, refetchOnWindowFocus: false, staleTime: 300000, gcTime: 600000,
  })
})
