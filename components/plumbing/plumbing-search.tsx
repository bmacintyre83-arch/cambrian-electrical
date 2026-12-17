'use client'

import { forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { CornerDownLeft, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { closeDialog, openDialog } from '@/lib/dialog'
import { PLUMBING_GROUPS, PLUMBING_TOOLS, type PlumbingToolId } from '@/lib/plumbing/tools'

export type PlumbingSearchHandle = { open: () => void }

export const PlumbingSearch = forwardRef<
  PlumbingSearchHandle,
  { active: PlumbingToolId; onSelect: (id: PlumbingToolId) => void }
>(function PlumbingSearch({ active, onSelect }, ref) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  useImperativeHandle(ref, () => ({
    open() {
      setQuery('')
      setIndex(0)
      openDialog(dialogRef.current)
      requestAnimationFrame(() => inputRef.current?.focus())
    },
  }))

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase()
    const score = (t: (typeof PLUMBING_TOOLS)[number]) => {
      const label = t.label.toLowerCase()
      if (label.startsWith(q)) return 4
      if (label.split(/[^a-z0-9]+/).some((word) => word.startsWith(q))) return 3
      if (label.includes(q)) return 2
      if (t.blurb.toLowerCase().includes(q)) return 1
      return `${t.keywords}`.toLowerCase().includes(q) ? 0 : -1
    }
    const ranked = q
      ? PLUMBING_TOOLS.map((t) => ({ t, s: score(t) }))
          .filter((r) => r.s >= 0)
          .sort((a, b) => b.s - a.s)
          .map((r) => r.t)
      : [...PLUMBING_TOOLS]
    const groupOrder = [...new Set(ranked.map((t) => t.group))]
    return groupOrder
      .map((id) => PLUMBING_GROUPS.find((g) => g.id === id))
      .filter((g): g is (typeof PLUMBING_GROUPS)[number] => Boolean(g))
      .map((g) => ({ ...g, tools: ranked.filter((t) => t.group === g.id) }))
  }, [query])

  const results = useMemo(() => grouped.flatMap((g) => g.tools), [grouped])

  function choose(id: PlumbingToolId) {
    closeDialog(dialogRef.current)
    onSelect(id)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      const hit = results[index]
      if (hit) choose(hit.id)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Find a tool"
      onClick={(e) => {
        if (e.target === dialogRef.current) closeDialog(dialogRef.current)
      }}
      className="m-auto max-h-[85dvh] w-[min(36rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-primary/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <div className="flex items-center gap-3 border-b px-4">
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setIndex(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Find a tool, e.g. offset, dfu, backflow"
            aria-label="Find a tool"
            aria-controls="plumbing-search-results"
            aria-activedescendant={results[index] ? `plumbing-option-${results[index].id}` : undefined}
            role="combobox"
            aria-expanded="true"
            className="h-14 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => closeDialog(dialogRef.current)}
            className="flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
          >
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div id="plumbing-search-results" role="listbox" aria-label="Tools" className="flex-1 overflow-y-auto p-2">
          {grouped.map((g) => (
            <div key={g.id} role="group" aria-label={g.label} className="flex flex-col pb-2">
              <span className="px-3 pt-2 pb-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {g.label}
              </span>
              {g.tools.map((t) => {
                const Symbol = t.symbol
                const highlighted = results[index]?.id === t.id
                return (
                  <button
                    key={t.id}
                    id={`plumbing-option-${t.id}`}
                    type="button"
                    role="option"
                    aria-selected={highlighted}
                    onMouseEnter={() => setIndex(results.findIndex((r) => r.id === t.id))}
                    onClick={() => choose(t.id)}
                    className={cn('flex items-center gap-3 rounded-lg px-3 py-2.5 text-left', highlighted && 'bg-muted')}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background text-primary">
                      <Symbol className="size-6" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm font-medium">
                        {t.label}
                        {t.id === active && <span className="ml-2 text-xs font-normal text-muted-foreground">Current</span>}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">{t.blurb}</span>
                    </span>
                    {highlighted && <CornerDownLeft aria-hidden="true" className="hidden size-4 text-muted-foreground md:block" />}
                  </button>
                )
              })}
            </div>
          ))}
          {results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">No tools match that search.</p>
          )}
        </div>
      </div>
    </dialog>
  )
})
