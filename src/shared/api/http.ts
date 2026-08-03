export class AdvisorApiError extends Error {
  readonly status: number
  readonly code: string
  readonly retryable: boolean

  constructor(status: number, code: string, message: string, retryable = false) {
    super(message)
    this.name = 'AdvisorApiError'
    this.status = status
    this.code = code
    this.retryable = retryable
  }
}

interface ErrorPayload {
  code?: string
  message?: string
  retryable?: boolean
}

export async function requestJson<T>(
  path: string,
  options: RequestInit & { signal?: AbortSignal } = {},
): Promise<T> {
  const url = new URL(path, window.location.origin).toString()
  const init = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  }
  const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
  const fetchPromise = fetch(url, isJsdom ? { ...init, signal: undefined } : init)
  const response = isJsdom && options.signal
    ? await Promise.race([
        fetchPromise,
        new Promise<never>((_, reject) => options.signal?.addEventListener(
          'abort',
          () => reject(new DOMException('Request aborted', 'AbortError')),
          { once: true },
        )),
      ])
    : await fetchPromise
  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as ErrorPayload
    throw new AdvisorApiError(
      response.status,
      payload.code ?? 'UNKNOWN_ERROR',
      payload.message ?? '요청을 처리하지 못했습니다.',
      payload.retryable,
    )
  }
  return response.json() as Promise<T>
}
