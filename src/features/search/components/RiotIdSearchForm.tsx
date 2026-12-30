'use client'

import { useRef, useState, type FormEvent } from 'react'
import Button from '@/features/common/components/Button'
import Input from '@/features/common/components/Input'
import type { RiotId } from '@/features/search/types/riot-id.types'
import { parseRiotId } from '@/features/search/utils/parseRiotId'

export default function RiotIdSearchForm() {
  const [draft, setDraft] = useState('')
  const [hasInteracted, setHasInteracted] = useState(false)
  const [submittedId, setSubmittedId] = useState<RiotId | null>(null)
  const isComposing = useRef(false)
  const parsedId = parseRiotId(draft)
  const hasError = hasInteracted && draft.trim() !== '' && !parsedId

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isComposing.current) return

    if (!parsedId) {
      setHasInteracted(true)
      return
    }

    setSubmittedId(parsedId)
  }

  return (
    <form aria-label="Riot ID 검색" onSubmit={handleSubmit} className="text-left">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
        <Input
          label="Riot ID"
          placeholder="이름#태그"
          hint="예: Player#KR1"
          error={hasError ? '이름과 태그를 #으로 구분해 주세요.' : undefined}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          value={draft}
          onChange={event => {
            const value = event.target.value
            setDraft(value)
            setSubmittedId(null)
            if (!value.trim()) setHasInteracted(false)
          }}
          onBlur={() => setHasInteracted(Boolean(draft.trim()))}
          onCompositionStart={() => { isComposing.current = true }}
          onCompositionEnd={() => { isComposing.current = false }}
          onKeyDown={event => {
            if (event.key !== 'Enter') return
            if (isComposing.current || event.nativeEvent.isComposing || event.keyCode === 229) {
              event.preventDefault()
            } else if (!parsedId) {
              event.preventDefault()
              setHasInteracted(true)
            }
          }}
        />
        <Button type="submit" size="lg" disabled={!parsedId} className="sm:mt-7 sm:min-w-32">
          분석하기
        </Button>
      </div>
      <p role="status" className="mt-3 text-muted empty:mt-0">
        {submittedId && 'Riot ID 형식을 확인했어요. 경기 분석은 아직 지원하지 않아요.'}
      </p>
    </form>
  )
}
