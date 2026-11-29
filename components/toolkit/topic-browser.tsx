'use client'

import { useState } from 'react'
import { ChevronDown, Search, Shuffle } from 'lucide-react'
import { QUESTION_CATEGORIES, courseLabel } from '@/lib/question-categories'
import { cn } from '@/lib/utils'

type Props = {
  activeId: string
  answeredFor: (courseId: string) => number
  onSelect: (courseId: string) => void
  onMix: (categoryId: string | null) => void
}

export function TopicBrowser({ activeId, answeredFor, onSelect, onMix }: Props) {
  const [query, setQuery] = useState('')
  const activeCategory = QUESTION_CATEGORIES.find((cat) => cat.courses.some((c) => c.id === activeId))?.id
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(QUESTION_CATEGORIES.map((cat) => [cat.id, cat.id === (activeCategory ?? 'safety')])),
  )

  const q = query.trim().toLowerCase()
  const filtering = q.length > 0

  return (
    <div className="flex flex-col gap-3">
      <label className="relative flex items-center">
        <span className="sr-only">Search topics</span>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics"
          className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>

      <button
        type="button"
        onClick={() => onMix(null)}
        aria-pressed={activeId === 'mix-all'}
        className={cn(
          'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors',
          activeId === 'mix-all' ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
        )}
      >
        <Shuffle aria-hidden="true" className="size-4" />
        Mixed review: all topics
      </button>

      <div className="flex flex-col gap-2">
        {QUESTION_CATEGORIES.map((cat) => {
          const courses = filtering
            ? cat.courses.filter((c) => `${courseLabel(c)} ${c.description}`.toLowerCase().includes(q))
            : cat.courses
          if (filtering && courses.length === 0) return null
          const isOpen = filtering || open[cat.id]
          const total = cat.courses.reduce((n, c) => n + c.questions.length, 0)
          const done = cat.courses.reduce((n, c) => n + answeredFor(c.id), 0)
          const panelId = `topic-group-${cat.id}`

          return (
            <div key={cat.id} className="rounded-xl border bg-card">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-muted/60"
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-semibold">{cat.label}</span>
                  <span className="truncate text-xs text-muted-foreground">{cat.description}</span>
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{`${done}/${total}`}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn('size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
                />
              </button>

              {isOpen && (
                <div id={panelId} className="flex flex-col gap-1 border-t p-2">
                  <ul className="flex flex-col gap-0.5">
                    {courses.map((c) => {
                      const answered = answeredFor(c.id)
                      const active = c.id === activeId
                      const pct = (answered / c.questions.length) * 100
                      return (
                        <li key={c.id}>
                          <button
                            type="button"
                            onClick={() => onSelect(c.id)}
                            aria-current={active ? 'true' : undefined}
                            className={cn(
                              'flex w-full flex-col gap-1.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                              active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted',
                            )}
                          >
                            <span className="flex items-baseline gap-2">
                              <span className="flex-1 text-pretty leading-snug">{courseLabel(c)}</span>
                              <span
                                className={cn(
                                  'shrink-0 font-mono text-xs tabular-nums',
                                  active ? 'opacity-75' : 'text-muted-foreground',
                                )}
                              >
                                {`${answered}/${c.questions.length}`}
                              </span>
                            </span>
                            {answered > 0 && (
                              <span
                                aria-hidden="true"
                                className={cn('h-1 overflow-hidden rounded-full', active ? 'bg-primary-foreground/25' : 'bg-muted')}
                              >
                                <span
                                  className={cn('block h-full', active ? 'bg-primary-foreground' : 'bg-accent')}
                                  style={{ width: `${pct}%` }}
                                />
                              </span>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  {!filtering && (
                    <button
                      type="button"
                      onClick={() => onMix(cat.id)}
                      aria-pressed={activeId === `mix-${cat.id}`}
                      className={cn(
                        'mt-1 flex items-center gap-2 rounded-lg border border-dashed px-2.5 py-2 text-left text-xs font-medium',
                        activeId === `mix-${cat.id}` ? 'border-primary text-primary' : 'text-muted-foreground hover:bg-muted',
                      )}
                    >
                      <Shuffle aria-hidden="true" className="size-3.5" />
                      {`Mixed review: ${cat.label}`}
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
        {filtering && QUESTION_CATEGORIES.every((cat) => !cat.courses.some((c) => `${courseLabel(c)} ${c.description}`.toLowerCase().includes(q))) && (
          <p className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">No topics match that search.</p>
        )}
      </div>
    </div>
  )
}
