'use client'

import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle } from 'lucide-react'
import { CUE_DECKS, type CueCard } from '@/lib/cue-cards'

function shuffled<T>(items: T[]) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function CueCards({ initialTopicId }: { initialTopicId?: string }) {
  const [deckId, setDeckId] = useState(initialTopicId ?? CUE_DECKS[0].topicId)
  const deck = useMemo(() => CUE_DECKS.find((d) => d.topicId === deckId) ?? CUE_DECKS[0], [deckId])
  const [order, setOrder] = useState<CueCard[]>(deck.cards)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState<Set<string>>(new Set())

  function reset(cards: CueCard[]) {
    setOrder(cards)
    setIndex(0)
    setFlipped(false)
  }

  function chooseDeck(id: string) {
    const next = CUE_DECKS.find((d) => d.topicId === id) ?? CUE_DECKS[0]
    setDeckId(id)
    setKnown(new Set())
    reset(next.cards)
  }

  function go(delta: number) {
    setFlipped(false)
    setIndex((i) => (i + delta + order.length) % order.length)
  }

  function markKnown() {
    const card = order[index]
    setKnown((prev) => new Set(prev).add(card.id))
    go(1)
  }

  function reviewMissed() {
    const missed = deck.cards.filter((c) => !known.has(c.id))
    if (missed.length) reset(missed)
  }

  const card = order[index]
  const knownCount = deck.cards.filter((c) => known.has(c.id)).length

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deck</span>
          <select
            value={deckId}
            onChange={(e) => chooseDeck(e.target.value)}
            className="h-10 w-full rounded-lg border bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-96"
          >
            {Array.from(new Set(CUE_DECKS.map((d) => d.part))).map((part) => (
              <optgroup key={part} label={part}>
                {CUE_DECKS.filter((d) => d.part === part).map((d) => (
                  <option key={d.topicId} value={d.topicId}>
                    {`${d.title} (${d.cards.length})`}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => reset(shuffled(order))}
            className="inline-flex h-10 items-center gap-2 rounded-lg border bg-card px-3 text-sm font-medium hover:bg-muted"
          >
            <Shuffle aria-hidden="true" className="size-4" />
            Shuffle
          </button>
          <button
            type="button"
            onClick={() => {
              setKnown(new Set())
              reset(deck.cards)
            }}
            className="inline-flex h-10 items-center gap-2 rounded-lg border bg-card px-3 text-sm font-medium hover:bg-muted"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Restart
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{`Card ${index + 1} of ${order.length}`}</span>
        <span>{`${knownCount} / ${deck.cards.length} known`}</span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div className="h-full bg-primary transition-all" style={{ width: `${(knownCount / deck.cards.length) * 100}%` }} />
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        aria-label={flipped ? 'Show question' : 'Show answer'}
        className="group h-72 w-full [perspective:1200px] focus-visible:outline-none sm:h-80"
      >
        <div
          className={`relative h-full w-full rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] group-focus-visible:ring-2 group-focus-visible:ring-ring ${flipped ? '[transform:rotateY(180deg)]' : ''}`}
        >
          <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border bg-card p-6 text-left [backface-visibility:hidden]">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {card.kind === 'formula' ? 'Formula' : 'Question'}
            </span>
            <p className="text-pretty text-xl font-semibold leading-snug sm:text-2xl">{card.front}</p>
            <span className="text-xs text-muted-foreground">Tap or press Space to flip</span>
          </div>
          <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-primary bg-card p-6 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Answer</span>
            <p className={`text-pretty leading-relaxed ${card.kind === 'formula' ? 'font-mono text-xl' : 'text-base sm:text-lg'}`}>
              {card.back}
            </p>
            <span className="text-xs text-muted-foreground">{deck.title}</span>
          </div>
        </div>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => go(-1)}
          className="inline-flex h-10 items-center gap-2 rounded-lg border bg-card px-3 text-sm font-medium hover:bg-muted"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Previous
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex h-10 items-center rounded-lg border bg-card px-3 text-sm font-medium hover:bg-muted"
          >
            Still learning
          </button>
          <button
            type="button"
            onClick={markKnown}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Check aria-hidden="true" className="size-4" />
            Got it
          </button>
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          className="inline-flex h-10 items-center gap-2 rounded-lg border bg-card px-3 text-sm font-medium hover:bg-muted"
        >
          Next
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      {knownCount > 0 && knownCount < deck.cards.length && (
        <button type="button" onClick={reviewMissed} className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline">
          {`Review only the ${deck.cards.length - knownCount} cards still learning`}
        </button>
      )}
    </div>
  )
}
