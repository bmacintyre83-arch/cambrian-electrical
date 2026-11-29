'use client'

import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Panel } from '@/components/toolkit/primitives'
import { LEVELS, QUESTIONS, type LevelId } from '@/lib/plumbing/questions'
import { Segmented } from '../ui'

type Filter = LevelId | 'all'

export function PlumbingQuestions() {
  const [filter, setFilter] = useState<Filter>('student')
  const [answers, setAnswers] = useState<Record<number, number>>({})

  const list = QUESTIONS.map((q, index) => ({ ...q, index })).filter((q) => filter === 'all' || q.level === filter)
  const answered = list.filter((q) => answers[q.index] !== undefined)
  const correct = answered.filter((q) => answers[q.index] === q.answer).length

  const reset = () =>
    setAnswers((a) => {
      const next = { ...a }
      for (const q of list) delete next[q.index]
      return next
    })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Segmented
          label="Experience level"
          value={filter}
          onChange={setFilter}
          options={[...LEVELS.map((l) => ({ value: l.id as Filter, label: l.label })), { value: 'all', label: 'All' }]}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3">
          <p className="text-sm" aria-live="polite">
            <span className="font-mono font-semibold tabular-nums">{`${correct} / ${answered.length}`}</span>
            <span className="text-muted-foreground">{` correct · ${list.length - answered.length} left`}</span>
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Reset this set
          </button>
        </div>
      </div>

      <ol className="flex flex-col gap-4">
        {list.map((q, n) => {
          const picked = answers[q.index]
          const done = picked !== undefined
          return (
            <li key={q.index}>
              <Panel title={`${n + 1}. ${q.prompt}`} description={LEVELS.find((l) => l.id === q.level)?.label}>
                <fieldset className="flex flex-col gap-2">
                  <legend className="sr-only">{q.prompt}</legend>
                  {q.choices.map((choice, i) => {
                    const isAnswer = i === q.answer
                    const isPicked = i === picked
                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={done}
                        aria-pressed={isPicked}
                        onClick={() => setAnswers((a) => ({ ...a, [q.index]: i }))}
                        className={cn(
                          'flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          !done && 'hover:border-primary hover:bg-primary/5',
                          done && isAnswer && 'border-success bg-success/10 text-foreground',
                          done && isPicked && !isAnswer && 'border-destructive bg-destructive/10',
                          done && !isAnswer && !isPicked && 'opacity-60',
                        )}
                      >
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs">
                          {done && isAnswer ? (
                            <Check aria-hidden="true" className="size-3.5 text-success" />
                          ) : done && isPicked ? (
                            <X aria-hidden="true" className="size-3.5 text-destructive" />
                          ) : (
                            String.fromCharCode(65 + i)
                          )}
                        </span>
                        <span className="flex-1">{choice}</span>
                        {done && isAnswer && <span className="sr-only">Correct answer</span>}
                        {done && isPicked && !isAnswer && <span className="sr-only">Your answer, incorrect</span>}
                      </button>
                    )
                  })}
                </fieldset>
                {done && (
                  <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">{picked === q.answer ? 'Correct. ' : 'Not quite. '}</span>
                    {q.explain}
                  </p>
                )}
              </Panel>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
