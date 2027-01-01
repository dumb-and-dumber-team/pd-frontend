type Player = { gameName: string; tagLine: string }
type PlayerTab = 'analysis' | 'dna' | 'matches'

export function decodePlayerParams(params: Player): Player | null {
  try {
    const gameName = decodeURIComponent(params.gameName).trim()
    const tagLine = decodeURIComponent(params.tagLine).trim()
    if (!gameName || !tagLine) return null
    return { gameName, tagLine }
  } catch {
    return null
  }
}

export function playerPath({ gameName, tagLine }: Player, tab: PlayerTab) {
  return `/player/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}/${tab}`
}
