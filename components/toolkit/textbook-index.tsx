'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { STUDY_PARTS } from '@/lib/delmar'

type IndexRef = { id: string; label: string }
type IndexEntry = { term: string; definition?: string; refs: IndexRef[] }

const TERM_PATTERN = /^([A-Z0-9][^:]{1,60}):\s+(.+)$/

function shortLabel(title: string) {
  const match = title.match(/^(Unit \d+|Appendix [A-Z]|Glossary · [A-Z])/)
  return match ? match[1].replace(' · ', ' ') : title
}

function buildIndex(): IndexEntry[] {
  const topics = STUDY_PARTS.flatMap((p) => p.topics)
  const lessons = topics
    .filter((t) => !t.id.startsWith('glossary'))
    .map((t) => ({ t, text: [t.title, t.summary, ...t.concepts, ...t.formulas].join(' ').toLowerCase() }))

  const entries = new Map<string, IndexEntry>()

  for (const topic of topics) {
    if (!topic.id.startsWith('glossary')) continue
    for (const concept of topic.concepts) {
      const m = concept.match(TERM_PATTERN)
      if (!m) continue
      const term = m[1].trim()
      const key = term.toLowerCase()
      if (entries.has(key)) continue
      const needle = term.replace(/\s*\(.*?\)\s*/g, ' ').trim().toLowerCase()
      const refs: IndexRef[] = lessons
        .filter(({ text }) => needle.length > 2 && text.includes(needle))
        .slice(0, 6)
        .map(({ t }) => ({ id: t.id, label: shortLabel(t.title) }))
      refs.push({ id: topic.id, label: shortLabel(topic.title) })
      entries.set(key, { term, definition: m[2], refs })
    }
  }

  for (const { t } of lessons) {
    const name = t.title.replace(/^(Unit \d+|Appendix [A-Z])\s*·\s*/, '')
    const key = name.toLowerCase()
    if (!entries.has(key)) entries.set(key, { term: name, refs: [{ id: t.id, label: shortLabel(t.title) }] })
  }

  return [...entries.values()].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }))
}

const INDEX = buildIndex()

function firstLetter(term: string) {
  const c = term[0].toUpperCase()
  return /[A-Z]/.test(c) ? c : '#'
}

export function TextbookIndex({ onOpenTopic }: { onOpenTopic: (id: string) => void }) {
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = q ? INDEX.filter((e) => e.term.toLowerCase().includes(q)) : INDEX
    const map = new Map<string, IndexEntry[]>()
    for (const e of filtered) {
      const l = firstLetter(e.term)
      map.set(l, [...(map.get(l) ?? []), e])
    }
    return [...map.entries()]
  }, [query])

  return (
    <div className="flex flex-col gap-4">
      <label className="relative block">
        <span className="sr-only">Search index</span>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${INDEX.length} index terms`}
          className="h-10 w-full rounded-lg border bg-card pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>

      <nav aria-label="Index letters" className="flex flex-wrap gap-1">
        {groups.map(([letter]) => (
          <a
            key={letter}
            href={`#index-${letter}`}
            className="flex size-8 items-center justify-center rounded-md border bg-card font-mono text-xs hover:bg-secondary"
          >
            {letter}
          </a>
        ))}
      </nav>

      {groups.length === 0 && <p className="text-sm text-muted-foreground">No index terms match that search.</p>}

      {groups.map(([letter, entries]) => (
        <section key={letter} id={`index-${letter}`} aria-labelledby={`index-h-${letter}`} className="flex scroll-mt-4 flex-col gap-2">
          <h2 id={`index-h-${letter}`} className="border-b pb-1 font-mono text-sm font-semibold text-primary">
            {letter}
          </h2>
          <ul className="flex flex-col">
            {entries.map((e) => (
              <li key={e.term} className="flex flex-col gap-1 py-2 text-sm sm:flex-row sm:items-baseline sm:gap-3">
                <span className="font-medium sm:w-64 sm:shrink-0" title={e.definition}>
                  {e.term}
                </span>
                <span className="flex flex-wrap gap-x-2 gap-y-1">
                  {e.refs.map((r, i) => (
                    <span key={r.id} className="font-mono text-xs text-muted-foreground">
                      <button
                        type="button"
                        onClick={() => onOpenTopic(r.id)}
                        className="underline-offset-2 hover:text-primary hover:underline"
                      >
                        {r.label}
                      </button>
                      {i < e.refs.length - 1 && ','}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
