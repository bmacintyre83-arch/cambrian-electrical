'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Layers, Search } from 'lucide-react'
import { CueCards } from './cue-cards'
import { STUDY_PARTS, type ToolLink } from '@/lib/delmar'
import { Formula } from './primitives'
import { TextbookIndex } from './textbook-index'
import { WorkedExampleCard } from './worked-example'
import { UNIT_EXAMPLES } from '@/lib/worked-examples'

const TOOL_LABELS: Record<ToolLink, string> = {
  ohms: "Ohm's Law",
  resistor: 'Colour Code',
  networks: 'Series & Parallel',
  ac: 'AC & Power',
  residential: 'Residential Wiring',
  cec: 'CEC Reference',
  formulas: 'Formula Sheet',
}

export function TextbookGuide({ onOpenTool }: { onOpenTool: (id: ToolLink) => void }) {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'topics' | 'index' | 'cue cards'>('topics')
  const [cardTopic, setCardTopic] = useState<string | undefined>()

  function openCards(id: string) {
    setCardTopic(id)
    setView('cue cards')
  }

  function openTopic(id: string) {
    setQuery('')
    setView('topics')
    requestAnimationFrame(() => {
      const el = document.getElementById(`topic-${id}`) as HTMLDetailsElement | null
      if (!el) return
      el.open = true
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const parts = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return STUDY_PARTS
    return STUDY_PARTS.map((part) => ({
      ...part,
      topics: part.topics.filter((t) =>
        [t.title, t.summary, ...t.concepts, ...t.formulas].join(' ').toLowerCase().includes(q),
      ),
    })).filter((part) => part.topics.length > 0)
  }, [query])

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground">
        {
          "A topic-by-topic companion to the Standard Textbook of Electricity (Canadian Edition). Each card has short, original review notes, key formulas and a link to the matching calculator. Use it with your textbook. It does not replace the textbook."
        }
      </div>

      <div role="tablist" aria-label="Guide view" className="flex w-fit gap-1 rounded-lg border bg-card p-1">
        {(['topics', 'cue cards', 'index'] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={view === v}
            onClick={() => setView(v)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize ${view === v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {v}
          </button>
        ))}
      </div>

      {view === 'index' ? (
        <TextbookIndex onOpenTopic={openTopic} />
      ) : view === 'cue cards' ? (
        <CueCards key={cardTopic} initialTopicId={cardTopic} />
      ) : (
      <>
      <label className="relative block">
        <span className="sr-only">Search topics</span>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics, e.g. reactance, slip, Kirchhoff"
          className="h-10 w-full rounded-lg border bg-card pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>

      {parts.length === 0 && <p className="text-sm text-muted-foreground">No topics match that search.</p>}

      {parts.map((part) => (
        <section key={part.id} aria-labelledby={`part-${part.id}`} className="flex flex-col gap-3">
          <h2 id={`part-${part.id}`} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {part.title}
          </h2>
          <div className="flex flex-col gap-2">
            {part.topics.map((topic) => (
              <details key={topic.id} id={`topic-${topic.id}`} data-section-title={topic.title} className="group scroll-mt-4 rounded-xl border bg-card open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-col gap-1">
                    <span className="font-medium">{topic.title}</span>
                    <span className="text-sm text-muted-foreground">{topic.summary}</span>
                  </span>
                  <span aria-hidden="true" className="mt-1 text-muted-foreground transition-transform group-open:rotate-90">
                    <ArrowRight className="size-4" />
                  </span>
                </summary>
                <div className="flex flex-col gap-4 border-t px-4 py-4">
                  <div>
                    <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Key concepts</h3>
                    <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                      {topic.concepts.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Formulas</h3>
                    <div className="flex flex-wrap gap-2">
                      {topic.formulas.map((f) => (
                        <Formula key={f}>{f}</Formula>
                      ))}
                    </div>
                  </div>
                  {UNIT_EXAMPLES[topic.id] && (
                    <div>
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Worked examples</h3>
                      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                        {UNIT_EXAMPLES[topic.id].map((ex, i) => (
                          <WorkedExampleCard key={ex.problem} example={ex} label={`Example ${i + 1}`} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openCards(topic.id)}
                    className="inline-flex w-fit items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted"
                  >
                    <Layers aria-hidden="true" className="size-4" />
                    Study cue cards
                  </button>
                  {topic.tool && (
                    <button
                      type="button"
                      onClick={() => onOpenTool(topic.tool as ToolLink)}
                      className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      {`Practise with ${TOOL_LABELS[topic.tool]}`}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </button>
                  )}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
      </>
      )}
    </div>
  )
}
