import { QueryClient } from '@tanstack/react-query'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60_000,
        gcTime: typeof window === 'undefined' ? Infinity : 10 * 60_000,
        retry: false,
        refetchOnWindowFocus: false,
      },
    },
  })
}
