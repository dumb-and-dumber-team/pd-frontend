import type { RiotId } from '@/features/search/types/riot-id.types'

export function parseRiotId(value: string): RiotId | null {
  const separator = value.lastIndexOf('#')
  if (separator === -1) return null

  const gameName = value.slice(0, separator).trim()
  const tagLine = value.slice(separator + 1).trim()

  if (!gameName || !tagLine) return null
  return { gameName, tagLine }
}
