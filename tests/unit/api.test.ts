/** @jest-environment node */
import { getJson } from '@/lib/api'

const request = jest.spyOn(globalThis, 'fetch')

beforeAll(() => {
  Object.defineProperty(globalThis, 'window', { configurable: true, value: {
    location: { origin: 'http://localhost' },
  } })
})
afterEach(() => { request.mockReset() })
afterAll(() => {
  request.mockRestore()
  Reflect.deleteProperty(globalThis, 'window')
})

test('쿼리 문자열과 취소 신호를 전달한다', async () => {
  const { signal } = new AbortController()
  request.mockResolvedValueOnce(Response.json(0))
  await expect(getJson('/api/test', { params: { q: '한 #', n: 0 }, signal })).resolves.toBe(0)
  const [url, options] = request.mock.calls[0]
  expect(String(url)).toBe('http://localhost/api/test?q=%ED%95%9C+%23&n=0')
  expect(options?.signal).toBe(signal)
})

test('204는 본문 없이 처리한다', async () => {
  request.mockResolvedValueOnce(new Response(null, { status: 204 }))
  await expect(getJson('/api/test')).resolves.toBeUndefined()
})

test('429에서 재시도 대기 정보를 보존하고 반복 호출하지 않는다', async () => {
  request.mockResolvedValueOnce(new Response('', { status: 429, headers: { 'Retry-After': '10' } }))
  await expect(getJson('/api/test')).rejects.toMatchObject({ status: 429, retryAfter: '10' })
  expect(request).toHaveBeenCalledTimes(1)
})

test('취소와 네트워크 실패, 잘못된 JSON을 구분한다', async () => {
  const signal = AbortSignal.abort()
  request.mockRejectedValueOnce(signal.reason)
  await expect(getJson('/api/test', { signal })).rejects.toBe(signal.reason)
  request.mockRejectedValueOnce(new TypeError())
  await expect(getJson('/api/test')).rejects.toMatchObject({ kind: 'network' })
  request.mockResolvedValueOnce(new Response(''))
  await expect(getJson('/api/test')).rejects.toMatchObject({ kind: 'invalid-json' })
})
