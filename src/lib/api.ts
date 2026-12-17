type GetOptions = {
  params?: Record<string, string | number | boolean | undefined>
  signal?: AbortSignal
}

export class ApiError extends Error {
  constructor(
    readonly kind: 'http' | 'network' | 'invalid-json',
    readonly status?: number,
    readonly retryAfter?: string | null,
    readonly body?: unknown,
  ) {
    super(kind === 'http' ? 'HTTP ' + status : kind)
    this.name = 'ApiError'
  }
}

export async function getJson<T = unknown>(
  path: string,
  { params, signal }: GetOptions = {},
): Promise<T | undefined> {
  const url = new URL(path, window.location.origin)
  if (url.origin !== window.location.origin || !url.pathname.startsWith('/api/')) {
    throw new TypeError('같은 출처의 /api/ 경로만 사용할 수 있습니다.')
  }
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value))
  }

  let response: Response
  let text: string
  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      mode: 'same-origin',
      signal,
    })
    if (response.status === 204) return undefined
    text = await response.text()
  } catch (error) {
    if (signal?.aborted || (error instanceof Error && error.name === 'AbortError')) {
      throw error
    }
    throw new ApiError('network')
  }

  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    if (response.ok) throw new ApiError('invalid-json', response.status)
  }
  if (!response.ok) {
    throw new ApiError('http', response.status, response.headers.get('Retry-After'), body)
  }
  return body as T
}
